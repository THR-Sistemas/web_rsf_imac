import React, { useEffect, useState } from 'react';
import axios from 'axios';
import User from 'types/User';
import { AuthContext } from './AuthContext';

export const AuthProvider = ({ children }: { children: JSX.Element }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const validateToken = async () => {
      const token: string | null = localStorage.getItem('accessToken');

      if (token) {
        const { data } = await axios.post<User>('validate-token', { token });

        if (data) {
          setUser({
            id: 4,
            name: 'matheus',
            cpfCnpj: '14525425456',
            isAdmin: false,
            token: token,
          });
        }
      }
    };

    validateToken();
  }, []);

  const login = async (email: string, password: string) => {
    const { data } = await axios.post<User>('login', { email, password });

    if (!data) return false;

    setUser(data);
    setToken(data.token);

    return true;
  };

  const setToken = (accessToken: string): void => {
    localStorage.setItem('accessToken', accessToken);
  };

  const logout = (): void => {
    axios.get('logout');

    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
