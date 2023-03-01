import { IOrganizationUnit } from './OrganizationUnit';

export interface IActivity {
  id: string;
  documents: any[];
  creation_date: string;
  modified_date: string;
  name: string;
  active: boolean;
  group: string;
  organization_unit: IOrganizationUnit;
}

export interface IActivityPost {
  name: string;
  active?: boolean;
  group: string;
  organization_unit: IOrganizationUnit;
}
