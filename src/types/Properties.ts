import { IActivity } from './Activity';
import { IDivision } from './Division';
import { IGroup } from './Group';
import { ILegalRepresentative } from './LegalRepresentative';
import { IOwners } from './Owner';
import { IPaginate } from './Pagination';
import { ISupportTable } from './SupportTable';

export interface IPropertiesRegister {
  id?: string;
  type: string;
  name: string;
  register_number: string;
  size: string;
  institution: string | null;
  mobile_number: string;
  postal_code: string;
  address: string;
  number: string;
  neighborhood: string;
  complement: string;
  state: string;
  city: string;
  file?: string;
  owners?: IOwners[] | null;
}

export interface IProperties {
  id: string;
  is_partial: boolean;
  owners: IOwners[];
  holder: IOwners;
  local_representatives: ILegalRepresentative[];
  creation_date: string;
  modified_date: string;
  type: string;
  name: string;
  register_number: string;
  car_number?: string;
  cae_number?: string;
  register_number: string;
  size: string;
  institution: string;
  mobile_number: string;
  postal_code: string;
  address: string;
  number: string;
  neighborhood: string;
  complement: string;
  state: string;
  city: string;
  file: string;
}

export interface IPropertiesProcess {
  id: string;
  is_partial: boolean;
  owners: string[];
  holder: string;
  local_representatives: ILegalRepresentative[];
  creation_date: string;
  modified_date: string;
  type: string;
  name: string;
  register_number: string;
  car_number?: string;
  cae_number?: string;
  register_number?: string;
  size: string;
  institution: string;
  mobile_number: string;
  postal_code: string;
  address: string;
  number: string;
  neighborhood: string;
  complement: string;
  state: string;
  city: string;
  file: string;
}

export interface IPropertyLicenses {
  id: string;
  property: IProperties;
  division: IDivision;
  group: IGroup;
  activity: IActivity;
  typology: ISupportTable;
  creation_date: string;
  modified_date: string;
}

export interface IPropertiesPaginate extends IPaginate<IProperties> {
  results: IProperties[];
}

export interface IPropertyLicensesPaginate
  extends IPaginate<IPropertyLicenses> {
  results: IPropertyLicenses[];
}

export type PropertyOrderingType =
  | 'creation_date'
  | '-creation_date'
  | 'register_number'
  | 'register_number'
  | '-register_number'
  | '-register_number'
  | 'name'
  | '-name'
  | 'type'
  | '-type'
  | 'city'
  | '-city';

export type PersonalLicenseOrderingType =
  | 'issueDate'
  | '-issueDate'
  | 'proccessNumber'
  | '-proccessNumber'
  | 'licenseTypology'
  | '-licenseTypology'
  | 'activity'
  | '-activity'
  | 'dueDate'
  | '-dueDate'
  | 'status'
  | '-status';
