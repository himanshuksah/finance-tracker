import { useState } from 'react';
import { apiCreateTransaction } from '@/lib/api';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus } from 'lucide-react';
import { CATEGORIES } from '@/lib/constants';
import { toast } from 'sonner';
import { validateTransaction } from '@/lib/validation';

interface QuickAddFormProps {
  userId: string;
  currencySymbol: string;
  onTransactionAdded: () => void;
}

export const QuickAddForm = ({ userId, currencySymbol, onTransactionAdded }: QuickAddFormProps) => {
  const today = new Date().toISOString().split('T')[0];
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'Income' | 'Expense'>('Expense');
  const [category, setCategory] = useState(CATEGORIES.Expense[0]);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(today);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentCategories = CATEGORIES[type];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category) return;

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount)) {
      toast.error('Please enter a valid amount');
      return;
    }

    const validation = validateTransaction({
      amount: numericAmount,
      description: description || undefined,
      category,
      type,
      date,
    });

    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await apiCreateTransaction({
        amount: numericAmount,
        type,
        category,
        description: description.slice(0, 500),
        date: new Date(date).toISOString(),
      });

      if (error) throw error;

      setAmount('');
      setDescription('');
      setDate(today);
      toast.success(`${type} recorded successfully!`);
      onTransactionAdded();
    } catch (error) {
      console.error('Error adding transaction:', error);
      toast.error('Failed to add transaction');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="shadow-xl border-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Plus className="w-5 h-5 text-primary" />
          Quick Add Transaction
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type Toggle */}
          <div className="flex gap-2 p-1 bg-muted rounded-lg">
            <Button
              type="button"
              onClick={() => {
                setType('Income');
                setCategory(CATEGORIES.Income[0]);
              }}
              variant={type === 'Income' ? 'default' : 'ghost'}
              className={`flex-1 ${type === 'Income' ? 'bg-gradient-to-r from-[hsl(var(--income-gradient-start))] to-[hsl(var(--income-gradient-end))] text-white' : ''}`}
            >
              Income
            </Button>
            <Button
              type="button"
              onClick={() => {
                setType('Expense');
                setCategory(CATEGORIES.Expense[0]);
              }}
              variant={type === 'Expense' ? 'default' : 'ghost'}
              className={`flex-1 ${type === 'Expense' ? 'bg-gradient-to-r from-[hsl(var(--expense-gradient-start))] to-[hsl(var(--expense-gradient-end))] text-white' : ''}`}
            >
              Expense
            </Button>
          </div>

          {/* Amount and Date */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount ({currencySymbol})</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                required
                className="font-mono text-lg"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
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

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Note (Optional)</Label>
            <Input
              id="description"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="E.g., Dinner with friends"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
          >
            {isSubmitting ? 'Recording...' : `Record ${type}`}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
