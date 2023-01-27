import { IUserOrganizationalUnity } from 'services/http/user';
import { InstitutionProps } from './Institution';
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

  user_organization_units: IUserOrganizationalUnity[];

  institution: Partial<InstitutionProps>;
  organizationUnit: string;
  firstPeriod: string;
  finalPeriod: string;
};

export default User;
