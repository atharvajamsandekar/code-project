import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('urbantrack_user');
    return raw ? JSON.parse(raw) : null;
  });

  const login = (payload) => {
    localStorage.setItem('urbantrack_token', payload.token);
    localStorage.setItem('urbantrack_user', JSON.stringify(payload.user));
    setUser(payload.user);
  };

  const logout = () => {
    localStorage.removeItem('urbantrack_token');
    localStorage.removeItem('urbantrack_user');
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
