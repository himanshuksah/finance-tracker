/**
 * App Currency & Category Configuration
 * If you add or remove currency codes here, also list them in ALLOWED_CURRENCIES
 * inside api/config.local.php (or api/config.php) so the PHP API accepts them.
 */
export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
];

export const DEFAULT_CURRENCY_CODE = 'INR';

export const CATEGORIES = {
  Income: ['Salary', 'Investment', 'Gift', 'Other Income'],
  Expense: ['Food', 'Transport', 'Rent', 'Utilities', 'Entertainment', 'Shopping', 'Health', 'Other Expense'],
};
