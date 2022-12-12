import { IGroup } from './Group';

export interface IDivision {
  id: string;
  groups: IGroup[];
  creation_date: string;
  modified_date: string;
  name: string;
  active: boolean;
}
