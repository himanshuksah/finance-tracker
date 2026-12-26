/**
 * API Client for self-hosted PHP backend
 */

// API base URL - Keep this as /api for same-domain hosting, or override with VITE_API_URL when needed
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const TOKEN_KEY = 'ft_auth_token';
const USER_KEY = 'ft_auth_user';

export interface User {
  id: string;
  email: string;
  email_verified?: boolean;
  created_at?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  message?: string;
}

export type TransactionType = 'Income' | 'Expense';

export interface TransactionRecord {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  description: string | null;
  date: string;
  created_at?: string;
}

export interface BudgetRecord {
  id: string;
  category: string;
  limit_amount: number;
  created_at?: string;
  updated_at?: string;
}

export interface RecurringRecord {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  description: string | null;
  frequency?: string;
  created_at?: string;
}

/**
 * Get stored auth token
 */
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Get stored user
 */
export function getStoredUser(): User | null {
  const data = localStorage.getItem(USER_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

/**
 * Store auth data
 */
function setAuth(token: string, user: User): void {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * Clear auth data
 */
export function clearAuth(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/**
 * Check if token is expired (JWT decode)
 */
export function isTokenExpired(): boolean {
  const token = getToken();
  if (!token) return true;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp < Date.now() / 1000;
  } catch {
    return true;
  }
}

/**
 * Make authenticated API request
 */
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ data: T | null; error: Error | null }> {
  const token = getToken();
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      // If unauthorized, clear auth
      if (response.status === 401) {
        clearAuth();
      }
      return { data: null, error: new Error(data.error || 'Request failed') };
    }

    return { data, error: null };
  } catch (err) {
    return { data: null, error: err instanceof Error ? err : new Error('Network error') };
  }
}

// ============ AUTH API ============

export async function apiRegister(email: string, password: string) {
  const result = await apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  if (result.data?.token && result.data?.user) {
    setAuth(result.data.token, result.data.user);
  }

  return result;
}

export async function apiLogin(email: string, password: string) {
  const result = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  if (result.data?.token && result.data?.user) {
    setAuth(result.data.token, result.data.user);
  }

  return result;
}

export async function apiLogout() {
  const result = await apiRequest('/auth/logout', { method: 'POST' });
  clearAuth();
  return result;
}

export async function apiGetUser() {
  return apiRequest<{ user: User }>('/auth/me');
}

export async function apiChangePassword(password: string) {
  return apiRequest('/auth/change-password', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

export async function apiForgotPassword(email: string) {
  return apiRequest('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export async function apiResetPassword(token: string, password: string) {
  return apiRequest('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({ token, password }),
  });
}

export async function apiSendMagicLink(email: string) {
  return apiRequest('/auth/magic-link', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export async function apiVerifyMagicLink(token: string) {
  const result = await apiRequest<AuthResponse>(`/auth/verify-magic-link?token=${token}`);
  
  if (result.data?.token && result.data?.user) {
    setAuth(result.data.token, result.data.user);
  }

  return result;
}

// ============ TRANSACTIONS API ============

export async function apiGetTransactions() {
  return apiRequest<TransactionRecord[]>('/transactions');
}

export async function apiCreateTransaction(data: {
  amount: number;
  type: string;
  category: string;
  description?: string;
  date: string;
}) {
  return apiRequest('/transactions', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function apiDeleteTransaction(id: string) {
  return apiRequest(`/transactions/${id}`, { method: 'DELETE' });
}

// ============ BUDGETS API ============

export async function apiGetBudgets() {
  return apiRequest<BudgetRecord[]>('/budgets');
}

export async function apiUpsertBudget(data: { category: string; limit_amount: number }) {
  return apiRequest('/budgets', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function apiDeleteBudget(id: string) {
  return apiRequest(`/budgets/${id}`, { method: 'DELETE' });
}

// ============ RECURRING API ============

export async function apiGetRecurring() {
  return apiRequest<RecurringRecord[]>('/recurring');
}

export async function apiCreateRecurring(data: {
  amount: number;
  type: string;
  category: string;
  description?: string;
  frequency?: string;
}) {
  return apiRequest('/recurring', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function apiDeleteRecurring(id: string) {
  return apiRequest(`/recurring/${id}`, { method: 'DELETE' });
}

// ============ SETTINGS API ============

export async function apiGetSettings() {
  return apiRequest<{ currency_code: string }>('/settings');
}

export async function apiUpdateSettings(data: { currency_code: string }) {
  return apiRequest('/settings', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
