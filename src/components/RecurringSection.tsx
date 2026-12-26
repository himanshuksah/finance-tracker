import { useState } from 'react';
import { apiCreateRecurring, apiDeleteRecurring, type RecurringRecord } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Repeat, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { CATEGORIES } from '@/lib/constants';
import { toast } from 'sonner';

interface RecurringSectionProps {
  userId: string;
  recurringTransactions: RecurringRecord[];
  currencySymbol: string;
  onRecurringChanged: () => void;
}

export const RecurringSection = ({ userId, recurringTransactions, currencySymbol, onRecurringChanged }: RecurringSectionProps) => {
  const [newRec, setNewRec] = useState({ 
    type: 'Expense' as 'Income' | 'Expense', 
    category: CATEGORIES.Expense[0], 
    amount: '', 
    description: '' 
  });
  const [isSaving, setIsSaving] = useState(false);

  const currentCategories = CATEGORIES[newRec.type];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(newRec.amount);

    if (!amount || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    setIsSaving(true);

    try {
      const { error } = await apiCreateRecurring({
        type: newRec.type,
        category: newRec.category,
        amount,
        description: newRec.description,
        frequency: 'Monthly',
      });

      if (error) throw error;

      setNewRec({ type: 'Expense', category: CATEGORIES.Expense[0], amount: '', description: '' });
      toast.success('Recurring transaction added');
      onRecurringChanged();
    } catch (error) {
      console.error('Error saving recurring transaction:', error);
      toast.error('Failed to add recurring transaction');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await apiDeleteRecurring(id);

      if (error) throw error;

      toast.success('Recurring transaction deleted');
      onRecurringChanged();
    } catch (error) {
      console.error('Error deleting recurring transaction:', error);
      toast.error('Failed to delete recurring transaction');
    }
  };

  return (
    <Card className="shadow-lg border-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Repeat className="w-5 h-5 text-primary" />
          Monthly Recurring Transactions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          {recurringTransactions.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No recurring records yet. Saved recurring items are planning records and are not posted automatically.
            </p>
          ) : (
            recurringTransactions.map((rec) => (
              <div
                key={rec.id}
                className={`flex items-center justify-between p-4 rounded-lg border-l-4 ${
                  rec.type === 'Income'
                    ? 'border-accent bg-accent/5'
                    : 'border-destructive bg-destructive/5'
                }`}
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className={`p-2 rounded-lg ${
                    rec.type === 'Income' 
                      ? 'bg-gradient-to-br from-[hsl(var(--income-gradient-start))] to-[hsl(var(--income-gradient-end))]' 
                      : 'bg-gradient-to-br from-[hsl(var(--expense-gradient-start))] to-[hsl(var(--expense-gradient-end))]'
                  }`}>
                    {rec.type === 'Income' ? (
                      <ArrowUp className="w-4 h-4 text-white" />
                    ) : (
                      <ArrowDown className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{rec.category}</p>
                    <p className="text-xs text-muted-foreground">
                      {rec.description || 'Monthly recurring'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`font-bold ${
                    rec.type === 'Income' ? 'text-accent' : 'text-destructive'
                  }`}>
                    {rec.type === 'Income' ? '+' : '-'}
                    {currencySymbol}{Number(rec.amount).toFixed(2)}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(rec.id)}
                    className="h-8 w-8"
                  >
                    <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSave} className="p-4 bg-primary/5 rounded-lg space-y-4">
          <p className="font-semibold text-sm">Add New Recurring Entry</p>
          
          <div className="flex gap-2">
            <Select 
              value={newRec.type} 
              onValueChange={(value: 'Income' | 'Expense') => 
                setNewRec({ ...newRec, type: value, category: CATEGORIES[value][0] })
              }
            >
              <SelectTrigger className="w-1/3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Income">Income</SelectItem>
                <SelectItem value="Expense">Expense</SelectItem>
              </SelectContent>
            </Select>
            
            <Select 
              value={newRec.category} 
              onValueChange={(value) => setNewRec({ ...newRec, category: value })}
            >
              <SelectTrigger className="flex-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currentCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="amount" className="text-xs">Amount</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={newRec.amount}
                onChange={(e) => setNewRec({ ...newRec, amount: e.target.value })}
                placeholder={`${currencySymbol} 0.00`}
                required
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="description" className="text-xs">Description</Label>
              <Input
                id="description"
                type="text"
                value={newRec.description}
                onChange={(e) => setNewRec({ ...newRec, description: e.target.value })}
                placeholder="e.g., Netflix"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSaving}
            className="w-full bg-gradient-to-r from-primary to-accent"
          >
            Add Recurring Entry
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
