import { apiUpdateSettings } from '@/lib/api';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { DollarSign, KeyRound } from 'lucide-react';
import { CURRENCIES } from '@/lib/constants';
import { toast } from 'sonner';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  currency: { code: string; symbol: string; name: string };
  setCurrency: (currency: { code: string; symbol: string; name: string }) => void;
  onPasswordChangeClick: () => void;
  onPasswordResetClick: () => void;
}

export const SettingsDialog = ({ open, onOpenChange, userId, currency, setCurrency, onPasswordChangeClick, onPasswordResetClick }: SettingsDialogProps) => {
  const handleCurrencyChange = async (code: string) => {
    const newCurrency = CURRENCIES.find(c => c.code === code);
    if (!newCurrency) return;

    try {
      const { error } = await apiUpdateSettings({ currency_code: code });

      if (error) throw error;

      setCurrency(newCurrency);
      toast.success('Currency updated');
    } catch (error) {
      console.error('Error updating currency:', error);
      toast.error('Failed to update currency');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-primary" />
            Settings
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="currency">Preferred Currency</Label>
            <Select value={currency.code} onValueChange={handleCurrencyChange}>
              <SelectTrigger id="currency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CURRENCIES.map((c) => (
                  <SelectItem key={c.code} value={c.code}>
                    {c.code} - {c.name} ({c.symbol})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <p className="text-sm text-muted-foreground">
            This will update the currency symbol displayed throughout the app.
          </p>
          
          <div className="pt-4 border-t space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={onPasswordChangeClick}
            >
              <KeyRound className="w-4 h-4 mr-2" />
              Change Password
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={onPasswordResetClick}
            >
              <KeyRound className="w-4 h-4 mr-2" />
              Reset Password (via Email)
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
