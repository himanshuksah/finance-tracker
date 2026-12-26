import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import {
  User,
  getToken,
  getStoredUser,
  clearAuth,
  isTokenExpired,
  apiLogin,
  apiRegister,
  apiLogout,
  apiGetUser,
  apiSendMagicLink,
  apiForgotPassword,
  apiVerifyMagicLink,
} from '@/lib/api';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(getStoredUser());
  const [loading, setLoading] = useState(true);

  // Check auth state on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = getToken();
      
      if (!token || isTokenExpired()) {
        clearAuth();
        setUser(null);
        setLoading(false);
        return;
      }

      // Verify token with server
      const { data, error } = await apiGetUser();
      if (error || !data?.user) {
        clearAuth();
        setUser(null);
      } else {
        setUser(data.user);
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Check for magic link token in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const magicToken = params.get('magic_token');
    
    if (magicToken) {
      apiVerifyMagicLink(magicToken).then(({ data, error }) => {
        if (data?.user) {
          setUser(data.user);
        } else if (error) {
          toast.error(error.message || 'Invalid or expired magic link');
        }
        // Clean magic_token from URL while preserving any other query params
        params.delete('magic_token');
        const nextQuery = params.toString();
        window.history.replaceState({}, '', `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}`);
      });
    }
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const { data, error } = await apiLogin(email, password);
    if (data?.user) {
      setUser(data.user);
    }
    return { data, error };
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    const { data, error } = await apiRegister(email, password);
    if (data?.user) {
      setUser(data.user);
    }
    return { data, error };
  }, []);

  const signOut = useCallback(async () => {
    const { error } = await apiLogout();
    setUser(null);
    return { error };
  }, []);

  const signInWithMagicLink = useCallback(async (email: string) => {
    return apiSendMagicLink(email);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    return apiForgotPassword(email);
  }, []);

  return {
    user,
    session: user ? { user } : null,
    loading,
    signIn,
    signUp,
    signOut,
    signInWithMagicLink,
    resetPassword,
  };
};
