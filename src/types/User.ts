type User = {
  uuid: string;
  id: number;
  username: string;
  name: string;
  cpfCnpj: string;
  isAdmin: boolean;
  is_active: boolean;
  is_staff: boolean;
  is_superuser: boolean;
  token: string;
  photo?: string;
  ssp: string;
  password?: string;
  identity_document: string;
  birth_date: string;
  email: string;
  mobile_number: string;
  institution?: any;
  function?: any;
  position?: any;
};

export default User;
