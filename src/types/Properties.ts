import { IPaginate } from './Pagination';

export interface IProperties {
  id: string;
  owners: string[];
  creation_date: string;
  modified_date: string;
  type: string;
  name: string;
  car_number: string;
  institution: string;
  postal_code: string;
  address: string;
  number: string;
  neighborhood: string;
  complement: string;
  state: string;
  city: string;
  file: string;
}

export interface IPropertiesPaginate extends IPaginate<IProperties> {
  results: IProperties[];
}
