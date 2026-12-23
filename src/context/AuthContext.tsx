import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  adminLogin,
  adminLogout,
  ApiRequestError,
  fetchCurrentAdmin,
  type AdminUserPayload,
} from '../services/api';

interface AuthContextValue {
  user: AdminUserPayload | null;
  loading: boolean;
  serviceUnavailable: boolean;
  refreshSession: () => Promise<void>;
  login: (email: string, password: string) => Promise<AdminUserPayload>;
  logout: () => Promise<void>;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUserPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [serviceUnavailable, setServiceUnavailable] = useState(false);

  const refreshSession = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchCurrentAdmin();
      setUser(data.user);
      setServiceUnavailable(false);
    } catch (err) {
      setUser(null);
      if (err instanceof ApiRequestError && err.status === 503) {
        setServiceUnavailable(true);
      } else {
        setServiceUnavailable(false);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const login = useCallback(async (email: string, password: string): Promise<AdminUserPayload> => {
    const result = await adminLogin(email, password);
    setUser(result.user);
    setServiceUnavailable(false);
    return result.user;
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    try {
      await adminLogout();
    } finally {
      setUser(null);
    }
  }, []);

  const hasPermission = useCallback(
    (permission: string): boolean => {
      if (!user) return false;
      return user.permissions.includes(permission);
    },
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        serviceUnavailable,
        refreshSession,
        login,
        logout,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
