import { z } from 'zod';
import { CATEGORIES } from './constants';

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number');

export const emailSchema = z
  .string()
  .email('Please enter a valid email address')
  .max(255, 'Email must be less than 255 characters');

export const transactionSchema = z.object({
  amount: z.number().positive('Amount must be positive').max(999999999, 'Amount too large'),
  description: z.string().max(500, 'Description must be less than 500 characters').optional(),
  category: z.string().min(1, 'Category is required'),
  type: z.enum(['Income', 'Expense']),
  date: z.string().min(1, 'Date is required'),
});

export const validatePassword = (password: string): { valid: boolean; error?: string } => {
  const result = passwordSchema.safeParse(password);
  if (result.success) {
    return { valid: true };
  }
  return { valid: false, error: result.error.issues[0]?.message };
};

export const validateEmail = (email: string): { valid: boolean; error?: string } => {
  const result = emailSchema.safeParse(email);
  if (result.success) {
    return { valid: true };
  }
  return { valid: false, error: result.error.issues[0]?.message };
};

export const validateTransaction = (data: {
  amount: number;
  description?: string;
  category: string;
  type: 'Income' | 'Expense';
  date: string;
}): { valid: boolean; error?: string } => {
  // Also validate category against allowed list
  const allowedCategories = [...CATEGORIES.Income, ...CATEGORIES.Expense];
  if (!allowedCategories.includes(data.category)) {
    return { valid: false, error: 'Invalid category selected' };
  }
  
  const result = transactionSchema.safeParse(data);
  if (result.success) {
    return { valid: true };
  }
  return { valid: false, error: result.error.issues[0]?.message };
};
