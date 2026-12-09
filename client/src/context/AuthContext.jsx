import { createContext, useContext, useEffect, useState } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [signedOut, setSignedOut] = useState(false);

  useEffect(() => {
    authService
      .getMe()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));

    const handleExpired = () => setUser(null);
    window.addEventListener('auth:expired', handleExpired);
    return () => window.removeEventListener('auth:expired', handleExpired);
  }, []);

  const startSession = (data) => {
    setSignedOut(false);
    setUser(data.user);
  };

  const login = async (credentials) => startSession(await authService.login(credentials));
  const signup = async (details) => startSession(await authService.signup(details));

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      setSignedOut(true);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signedOut, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
