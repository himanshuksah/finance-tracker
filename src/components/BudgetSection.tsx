import { useState } from 'react';
import { apiUpsertBudget, apiDeleteBudget, type BudgetRecord, type TransactionRecord } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { Target, Trash2 } from 'lucide-react';
import { CATEGORIES } from '@/lib/constants';
import { toast } from 'sonner';

interface BudgetSectionProps {
  userId: string;
  budgets: BudgetRecord[];
  transactions: TransactionRecord[];
  currencySymbol: string;
  onBudgetChanged: () => void;
}

export const BudgetSection = ({ userId, budgets, transactions, currencySymbol, onBudgetChanged }: BudgetSectionProps) => {
  const [newBudget, setNewBudget] = useState({ category: CATEGORIES.Expense[0], limit: '' });
  const [isSaving, setIsSaving] = useState(false);

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const monthlyExpenses = transactions.filter(t => {
    const date = new Date(t.date);
    return t.type === 'Expense' && date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  const spendingByCategory = monthlyExpenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
    return acc;
  }, {} as Record<string, number>);

  const handleSaveBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    const limit = parseFloat(newBudget.limit);

    if (!limit || limit <= 0) {
      toast.error('Please enter a valid budget amount');
      return;
    }

    setIsSaving(true);

    try {
      const { error } = await apiUpsertBudget({
        category: newBudget.category,
        limit_amount: limit,
      });

      if (error) throw error;

      setNewBudget({ ...newBudget, limit: '' });
      toast.success('Budget saved successfully');
      onBudgetChanged();
    } catch (error) {
      console.error('Error saving budget:', error);
      toast.error('Failed to save budget');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteBudget = async (id: string) => {
    try {
      const { error } = await apiDeleteBudget(id);

      if (error) throw error;

      toast.success('Budget deleted');
      onBudgetChanged();
    } catch (error) {
      console.error('Error deleting budget:', error);
      toast.error('Failed to delete budget');
    }
  };

  const availableCategories = CATEGORIES.Expense.filter(
    cat => !budgets.some(b => b.category === cat)
  );

  return (
    <Card className="shadow-lg border-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          Monthly Budget Goals
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {budgets.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No budgets set yet. Add one below to track your spending!
            </p>
          ) : (
            budgets.map((budget) => {
              const spent = spendingByCategory[budget.category] || 0;
              const limit = Number(budget.limit_amount);
              const percentage = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
              const isOverBudget = spent > limit;

              return (
                <div key={budget.id} className="space-y-2 p-4 bg-muted/50 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">{budget.category}</p>
                      <p className={`text-sm ${isOverBudget ? 'text-destructive' : 'text-muted-foreground'}`}>
                        {currencySymbol}{spent.toFixed(2)} / {currencySymbol}{limit.toFixed(2)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteBudget(budget.id)}
                      className="h-8 w-8"
                    >
                      <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                    </Button>
                  </div>
                  <Progress 
                    value={percentage} 
                    className={`h-2 ${isOverBudget ? '[&>div]:bg-destructive' : '[&>div]:bg-primary'}`}
                  />
                  {isOverBudget && (
                    <p className="text-xs text-destructive font-medium">⚠️ Over budget!</p>
                  )}
                </div>
              );
            })
          )}
        </div>

        {availableCategories.length > 0 && (
          <form onSubmit={handleSaveBudget} className="flex gap-2 p-4 bg-primary/5 rounded-lg">
            <Select 
              value={newBudget.category} 
              onValueChange={(value) => setNewBudget({ ...newBudget, category: value })}
            >
              <SelectTrigger className="flex-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {availableCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              type="number"
              step="0.01"
              value={newBudget.limit}
              onChange={(e) => setNewBudget({ ...newBudget, limit: e.target.value })}
              placeholder={`${currencySymbol} Limit`}
              required
              className="w-32"
            />
            <Button
              type="submit"
              disabled={isSaving}
              className="bg-gradient-to-r from-primary to-accent"
            >
              Set Goal
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
};
