import { IActivity } from './Activity';

export interface IGroup {
  id: string;
  activities: IActivity[];
  creation_date: string;
  modified_date: string;
  name: string;
  active: boolean;
  division: string;
}
