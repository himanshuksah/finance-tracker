import { ArrowUp, ArrowDown, Wallet } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import type { RecurringRecord, TransactionRecord } from '@/lib/api';

interface SummaryCardsProps {
  transactions: TransactionRecord[];
  recurringTransactions: RecurringRecord[];
  currencySymbol: string;
}

export const SummaryCards = ({ transactions, recurringTransactions, currencySymbol }: SummaryCardsProps) => {
  // Calculate current month totals
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const monthlyTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  const totalIncome = monthlyTransactions
    .filter(t => t.type === 'Income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = monthlyTransactions
    .filter(t => t.type === 'Expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Add recurring transactions to totals
  const recurringIncome = recurringTransactions
    .filter(t => t.type === 'Income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const recurringExpense = recurringTransactions
    .filter(t => t.type === 'Expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalWithRecurring = {
    income: totalIncome + recurringIncome,
    expense: totalExpense + recurringExpense,
  };

  const netBalance = totalWithRecurring.income - totalWithRecurring.expense;

  const formatAmount = (amount: number) => `${currencySymbol}${amount.toFixed(2)}`;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Net Balance */}
      <Card className="shadow-lg border-primary/20 bg-gradient-to-br from-card to-card/50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full -mr-16 -mt-16" />
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Wallet className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Net Balance</span>
          </div>
          <p className={`text-3xl font-bold ${netBalance >= 0 ? 'text-primary' : 'text-destructive'}`}>
            {formatAmount(netBalance)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">This month</p>
        </CardContent>
      </Card>

      {/* Total Income */}
      <Card className="shadow-lg border-accent/20 bg-gradient-to-br from-card to-card/50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/10 to-transparent rounded-full -mr-16 -mt-16" />
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-gradient-to-br from-[hsl(var(--income-gradient-start))] to-[hsl(var(--income-gradient-end))] rounded-lg">
              <ArrowUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Income</span>
          </div>
          <p className="text-3xl font-bold text-accent">
            +{formatAmount(totalWithRecurring.income)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">This month</p>
        </CardContent>
      </Card>

      {/* Total Expense */}
      <Card className="shadow-lg border-destructive/20 bg-gradient-to-br from-card to-card/50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-destructive/10 to-transparent rounded-full -mr-16 -mt-16" />
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-gradient-to-br from-[hsl(var(--expense-gradient-start))] to-[hsl(var(--expense-gradient-end))] rounded-lg">
              <ArrowDown className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Expense</span>
          </div>
          <p className="text-3xl font-bold text-destructive">
            -{formatAmount(totalWithRecurring.expense)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">This month</p>
        </CardContent>
      </Card>
    </div>
  );
};
