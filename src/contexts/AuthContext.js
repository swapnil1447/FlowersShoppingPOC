import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    // placeholder: in future call backend
    setUser({ email, name: email.split('@')[0] });
    return { ok: true };
  };

  const register = async (data) => {
    // placeholder: in future call backend
    setUser({ email: data.email, name: data.firstName || data.email.split('@')[0] });
    return { ok: true };
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout, register }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
