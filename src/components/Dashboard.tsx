import { useState, useEffect } from 'react';
import { apiGetTransactions, apiGetBudgets, apiGetRecurring, apiGetSettings, apiUpdateSettings, type TransactionRecord, type BudgetRecord, type RecurringRecord } from '@/lib/api';
import { QuickAddForm } from './QuickAddForm';
import { SummaryCards } from './SummaryCards';
import { BudgetSection } from './BudgetSection';
import { TransactionsList } from './TransactionsList';
import { RecurringSection } from './RecurringSection';
import { SettingsDialog } from './SettingsDialog';
import { PasswordResetDialog } from './PasswordResetDialog';
import { PasswordChangeDialog } from './PasswordChangeDialog';
import { SpendingChart } from './SpendingChart';
import { ThemeToggle } from './ThemeToggle';
import { Footer } from './Footer';
import { Logo } from './Logo';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LogOut, TrendingUp, Settings, Repeat, ListOrdered, BarChart3 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { CURRENCIES, DEFAULT_CURRENCY_CODE } from '@/lib/constants';
import { toast } from 'sonner';

export const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [currency, setCurrency] = useState(CURRENCIES.find(c => c.code === DEFAULT_CURRENCY_CODE)!);
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [budgets, setBudgets] = useState<BudgetRecord[]>([]);
  const [recurringTransactions, setRecurringTransactions] = useState<RecurringRecord[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [passwordChangeOpen, setPasswordChangeOpen] = useState(false);
  const [passwordResetOpen, setPasswordResetOpen] = useState(false);

  // Fetch user settings
  useEffect(() => {
    if (!user) return;

    const fetchSettings = async () => {
      const { data, error } = await apiGetSettings();

      if (error) {
        console.error('Error fetching settings:', error);
        return;
      }

      if (data) {
        setCurrency(current => CURRENCIES.find(c => c.code === data.currency_code) || current);
      }
    };

    fetchSettings();
  }, [user]);

  // Fetch transactions
  useEffect(() => {
    if (!user) return;

    const fetchTransactions = async () => {
      const { data, error } = await apiGetTransactions();

      if (error) {
        console.error('Error fetching transactions:', error);
        return;
      }

      setTransactions(data || []);
    };

    fetchTransactions();
  }, [user, refreshKey]);

  // Fetch budgets
  useEffect(() => {
    if (!user) return;

    const fetchBudgets = async () => {
      const { data, error } = await apiGetBudgets();

      if (error) {
        console.error('Error fetching budgets:', error);
        return;
      }

      setBudgets(data || []);
    };

    fetchBudgets();
  }, [user, refreshKey]);

  // Fetch recurring transactions
  useEffect(() => {
    if (!user) return;

    const fetchRecurring = async () => {
      const { data, error } = await apiGetRecurring();

      if (error) {
        console.error('Error fetching recurring transactions:', error);
        return;
      }

      setRecurringTransactions(data || []);
    };

    fetchRecurring();
  }, [user, refreshKey]);

  const handleSignOut = async () => {
    await signOut();
    toast.success('Signed out successfully');
    navigate('/login', { replace: true });
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo iconSize="md" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSettingsOpen(true)}
              className="border-primary/20"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleSignOut}
              aria-label="Sign out"
              className="border-primary/20"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Quick Add */}
          <div className="lg:col-span-1">
            <QuickAddForm
              userId={user.id}
              currencySymbol={currency.symbol}
              onTransactionAdded={handleRefresh}
            />
          </div>

          {/* Right Column - Summary & Tabs */}
          <div className="lg:col-span-2 space-y-6">
            <SummaryCards
              transactions={transactions}
              recurringTransactions={recurringTransactions}
              currencySymbol={currency.symbol}
            />

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-muted/50">
                <TabsTrigger value="overview" className="gap-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="hidden sm:inline">Overview</span>
                </TabsTrigger>
                <TabsTrigger value="analytics" className="gap-2">
                  <BarChart3 className="w-4 h-4" />
                  <span className="hidden sm:inline">Analytics</span>
                </TabsTrigger>
                <TabsTrigger value="recurring" className="gap-2">
                  <Repeat className="w-4 h-4" />
                  <span className="hidden sm:inline">Recurring</span>
                </TabsTrigger>
                <TabsTrigger value="history" className="gap-2">
                  <ListOrdered className="w-4 h-4" />
                  <span className="hidden sm:inline">History</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6 mt-6">
                <BudgetSection
                  userId={user.id}
                  budgets={budgets}
                  transactions={transactions}
                  currencySymbol={currency.symbol}
                  onBudgetChanged={handleRefresh}
                />
              </TabsContent>

              <TabsContent value="analytics" className="mt-6">
                <SpendingChart
                  transactions={transactions}
                  currencySymbol={currency.symbol}
                />
              </TabsContent>

              <TabsContent value="recurring" className="mt-6">
                <RecurringSection
                  userId={user.id}
                  recurringTransactions={recurringTransactions}
                  currencySymbol={currency.symbol}
                  onRecurringChanged={handleRefresh}
                />
              </TabsContent>

              <TabsContent value="history" className="mt-6">
                <TransactionsList
                  transactions={transactions}
                  currencySymbol={currency.symbol}
                  onTransactionDeleted={handleRefresh}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        userId={user.id}
        currency={currency}
        setCurrency={setCurrency}
        onPasswordChangeClick={() => {
          setSettingsOpen(false);
          setPasswordChangeOpen(true);
        }}
        onPasswordResetClick={() => {
          setSettingsOpen(false);
          setPasswordResetOpen(true);
        }}
      />

      <PasswordChangeDialog
        open={passwordChangeOpen}
        onOpenChange={setPasswordChangeOpen}
      />

      <PasswordResetDialog
        open={passwordResetOpen}
        onOpenChange={setPasswordResetOpen}
      />

      <Footer />
    </div>
  );
};
