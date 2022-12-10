import React, { useEffect, useState } from 'react';
import axios from 'axios';
import User from 'types/User';
import { AuthContext } from './AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';

export const AuthProvider = ({ children }: { children: JSX.Element }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const setToken = (accessToken: string): void => {
    localStorage.setItem('accessToken', accessToken);
  };

  const login = async (cpfCnpj: string, password: string) => {
    console.log(cpfCnpj);
    console.log(password);

    try {
      // const { status, data } = await axios.post(
      //   `${process.env.REACT_APP_BACKEND_URL}auth-token/`,
      //   {
      //     username: cpfCnpj,
      //     password: password,
      //   },
      // );
      const status = 200;

      //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      //                              IMPORTANT
      // CHANGE TOKEN THAT IS RETRIEVING VALUE
      // FROM A FIXED USER
      //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      const token = await axios.post(
        'https://crm.justutorial.com.br/api/token/',
        { username: '723.191.770-43', password: '123456789' },
      );
      console.log('VERIFICAR ESSE ARQUIVO QUANDO LOGIN FOR DESENVOLVIDO');

      const data: User = {
        id: 1,
        name: 'Matheus',
        cpfCnpj: '15426859885',
        token: token.data?.access,
        isAdmin: true,
      };

      if (status !== 200 || !data) return false;

      setUser(data);
      setToken(data.token);

      return true;
    } catch (error) {
      return false;
    }
  };

  const logout = (): void => {
    axios.get('logout');

    setUser(null);
  };

  useEffect(() => {
    if (!location.pathname.includes('login')) {
      const validateToken = async () => {
        const token: string | null = localStorage.getItem('accessToken');

        try {
          if (!token) throw Error('Token not found');

          // const { data } = await axios.post<User>('validate-token', { token });

          // if (!data) throw Error('Token not found');
        } catch (error) {
          navigate('/login');
        }
      };

      validateToken();
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
