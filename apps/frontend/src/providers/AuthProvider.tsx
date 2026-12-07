import { createContext, useContext, useEffect, useState } from 'react';
import type { PropsWithChildren } from 'react';
import type { AuthCredentials, AuthResponse, UserProfile } from '@personal-portfolio/shared/api/auth';
import { jsonBody, requestApi } from '../lib/api';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  login: (credentials: AuthCredentials) => Promise<void>;
  logout: () => void;
  register: (credentials: AuthCredentials) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const profile = JSON.parse(storedUser) as UserProfile | null;
        if (
          profile &&
          typeof profile.id === 'number' &&
          typeof profile.email === 'string' &&
          (profile.role === 'admin' || profile.role === 'user')
        ) {
          const { id, email, role, createdAt, updatedAt } = profile;
          setUser({ id, email, role, createdAt, updatedAt });
        }
      }
    } catch {
      // The session cache can be missing, blocked, or invalid.
    } finally {
      setLoading(false);
    }
  }, []);

  async function login(credentials: AuthCredentials) {
    const { accessToken, refreshToken } = await requestApi<AuthResponse>('/auth/login', {
      method: 'POST',
      ...jsonBody(credentials),
    });
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    const { id, email, role, createdAt, updatedAt } = await requestApi<UserProfile>('/auth/profile', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const profile = { id, email, role, createdAt, updatedAt };
    localStorage.setItem('user', JSON.stringify(profile));
    setUser(profile);
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  async function register(credentials: AuthCredentials) {
    await requestApi<UserProfile>('/auth/register', { method: 'POST', ...jsonBody(credentials) });
    await login(credentials);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
