import { IOrganizationUnit } from './OrganizationUnit';
import { IProperties } from './Properties';
import { ISolicitation } from './Solicitation';

export interface ITask {
  id: string;
  creation_date?: string;
  modified_date?: string;
  code: number;
  status: string;
  process: string;
  dispatch: string;
  property: IProperties;
  organization_unit: IOrganizationUnit;
  solicitation: ISolicitation;
}

export type TaskOrderingType =
  | 'processNumber'
  | '-processNumber'
  | 'process'
  | '-process'
  | 'status'
  | '-status'
  | 'userOrigin'
  | '-userOrigin'
  | 'dispatch'
  | '-dispatch'
  | 'dateSolic'
  | '-dateSolic'
  | 'timeProcess'
  | '-timeProcess'
  | 'totalTime'
  | '-totalTime';
