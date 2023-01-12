import { createContext } from 'react';
import User from 'types/User';

export type AuthContextType = {
  user: Pick<User, 'id' | 'name' | 'is_superuser' | 'token'> | null;
  getToken: () => string | null;
  login: (
    cpfCnpj: string,
    password: string,
    rememberMe: boolean,
  ) => Promise<boolean>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType,
);
