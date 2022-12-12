import React, { useState } from 'react';
import axios from 'axios';
import User from 'types/User';
import { AuthContext } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import { unmaskValue } from 'utils/mask';

export const AuthProvider = ({ children }: { children: JSX.Element }) => {
  const [user, setUser] = useState<Pick<
    User,
    'id' | 'name' | 'isAdmin' | 'token'
  > | null>(null);
  const navigate = useNavigate();

  const setToken = (accessToken: string): void => {
    localStorage.setItem('accessToken', accessToken);
  };

  const getToken = () => {
    return localStorage.getItem('accessToken');
  };

  const login = async (cpfCnpj: string, password: string) => {
    try {
      const { data, status } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}token/`,
        {
          username: unmaskValue(cpfCnpj),
          password: password,
        },
      );

      if (status !== 200) return false;

      // User mockado para teste
      if (cpfCnpj === '723.191.770-43') {
        setUser({
          id: 1,
          name: 'User Admin',
          isAdmin: true,
          token: data.access,
        });
      } else {
        setUser({
          id: 1,
          name: 'User Comum',
          isAdmin: false,
          token: data.access,
        });
      }

      // ERRO DE CORS AO ENVIAR O HEADER Authorization
      // const response = await axios.get(
      //   `${process.env.REACT_APP_BACKEND_URL}users/me/`,
      //   {
      //     headers: {
      //       Authorization: `Bearer ${data.access}`,
      //     },
      //   },
      // );

      //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      //                              IMPORTANT
      // CHANGE TOKEN THAT IS RETRIEVING VALUE
      // FROM A FIXED USER
      //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      // const token = await axios.post(
      //   'https://crm.justutorial.com.br/api/token/',
      //   { username: '723.191.770-43', password: '123456789' },
      // );
      // console.log('VERIFICAR ESSE ARQUIVO QUANDO LOGIN FOR DESENVOLVIDO');

      // const data: User = {
      //   id: 1,
      //   name: 'Matheus',
      //   cpfCnpj: '15426859885',
      //   token: token.data?.access,
      //   isAdmin: true,
      // };

      if (status !== 200 || !data) return false;

      // setUser(data);
      setToken(data.access);
    } catch (error) {
      return false;
    }

    return true;
  };

  const logout = (): void => {
    localStorage.removeItem('accessToken');
    setUser(null);
    navigate('/login', { replace: true });
  };

  return (
    <AuthContext.Provider value={{ user, getToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
