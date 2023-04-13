import React from 'react';
import axios from 'axios';
import User from 'types/User';
import { AuthContext } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import { unmaskValue } from 'utils/mask';
import { useSocket } from 'hooks/useSocket';

export const AuthProvider = ({ children }: { children: JSX.Element }) => {
  const navigate = useNavigate();
  const { clearSocket } = useSocket();

  const setToken = (
    accessToken: string,
    refreshToken: string,
    rememberMe: boolean,
  ): void => {
    if (rememberMe) {
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
    } else {
      sessionStorage.setItem('accessToken', accessToken);
      sessionStorage.setItem('refreshToken', refreshToken);
    }
  };

  const getToken = () => {
    return (
      localStorage.getItem('accessToken') ||
      sessionStorage.getItem('accessToken')
    );
  };

  const setUser = (user: User, rememberMe: boolean) => {
    if (rememberMe) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      sessionStorage.setItem('user', JSON.stringify(user));
    }
  };

  const getUser = () => {
    const rememberedUser = localStorage.getItem('user');
    const notRememberedUser = sessionStorage.getItem('user');
    return JSON.parse(rememberedUser || notRememberedUser || '{}');
  };

  const login = async (
    cpfCnpj: string,
    password: string,
    rememberMe: boolean,
  ) => {
    try {
      const { data, status } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}token/`,
        {
          username: unmaskValue(cpfCnpj),
          password: password,
        },
      );

      if (status !== 200) return false;

      //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      //                              IMPORTANT
      // CHANGE TOKEN THAT IS RETRIEVING VALUE
      // FROM A FIXED USER
      //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

      const response = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}users/me/`,
        {
          headers: {
            Authorization: `Bearer ${data?.access}`,
          },
        },
      );

      const userData: User = {
        id: 0,
        name: '',
        cpfCnpj: '',
        is_superuser: false,
        ...response?.data,
        token: data?.access,
      };

      if (status !== 200 || !data) return false;

      setUser(userData, rememberMe);
      setToken(userData?.token, data?.refresh, rememberMe);
    } catch (error) {
      return false;
    }

    return true;
  };

  const logout = (): void => {
    clearSocket();
    localStorage.clear();
    sessionStorage.clear();
    navigate('/login', { replace: true });
  };

  return (
    <AuthContext.Provider value={{ getUser, getToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
