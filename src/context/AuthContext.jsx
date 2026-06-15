import { createContext, useState, useCallback, useContext } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    try {
      // Simulate network request
      await new Promise((res) => setTimeout(res, 700));
      const loggedInUser = {
        id: '1',
        fullName: 'Marry Doe',
        email: email || 'Marry@Gmail.Com',
        company: 'PopX',
        isAgency: false,
      };
      setUser(loggedInUser);
      setIsAuthenticated(true);
      return { success: true };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(async (formData) => {
    setIsLoading(true);
    try {
      await new Promise((res) => setTimeout(res, 700));
      const newUser = { id: String(Date.now()), ...formData };
      setUser(newUser);
      setIsAuthenticated(true);
      return { success: true };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
