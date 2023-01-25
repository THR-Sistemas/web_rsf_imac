import { InstitutionProps } from './Institution';

export interface IPositionSelect {
  active?: boolean;
  creation_date?: string;
  date_validity?: string;
  id?: string;
  modified_date?: string;
  name?: string;
  type?: string;
  validity?: number;
}

export interface IFunctionSelect {
  active?: boolean;
  creation_date?: string;
  date_validity?: string;
  id?: string;
  modified_date?: string;
  name?: string;
  type?: string;
  validity?: number;
}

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
  registration: string;

  // position: FormSelectOption | string;

  position: IPositionSelect;

  // role: FormSelectOption | string;
  function: IFunctionSelect;

  institution: Partial<InstitutionProps>;
  organizationUnit: string;
  firstPeriod: string;
  finalPeriod: string;
};

export default User;
