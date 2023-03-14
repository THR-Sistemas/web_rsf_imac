import { InstitutionProps } from './Institution';
import { IOrganizationUnit } from './OrganizationUnit';
import { ISupportTable } from './SupportTable';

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
  is_attendant: boolean;
  is_collaborator: boolean;
  token: string;
  photo?: string;
  ssp: string;
  password?: string;
  identity_document: string;
  birth_date: string;
  email: string;
  mobile_number: string;
  registration: string;

  position: Partial<ISupportTable>;

  function: Partial<ISupportTable>;

  institution: Partial<InstitutionProps>;
  user_organization_units: IUserOrganizationUnit[];
  first_period: string;
  last_period: string;
};

export interface IRegisterUser {
  uuid: string;
  id: number;
  username: string;
  name: string;
  cpfCnpj: string;
  isAdmin: boolean;
  is_active: boolean;
  is_staff: boolean;
  is_collaborator: boolean;
  is_attendant: boolean;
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

  position: string;

  function: string;

  institution: string;
  organizationUnit: string;
  first_period: string;
  last_period: string;
}

export interface IUserOrganizationUnit {
  id: string;
  organization_unit: IOrganizationUnit;
  user: string;
}

export type UserOrderingType =
  | 'date_joined'
  | '-date_joined'
  | 'name'
  | '-name'
  | 'username'
  | '-username'
  | 'institution__corporate_name'
  | '-institution__corporate_name'
  | 'user_organization_units__organization_unit__institution__corporate_name'
  | '-user_organization_units__organization_unit__institution__corporate_name';

export default User;
