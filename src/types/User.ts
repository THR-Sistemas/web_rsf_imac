type User = {
  id: number;
  name: string;
  cpfCnpj: string;
  isAdmin: boolean;
  token: string;
  photo?: string;
};

export default User;
