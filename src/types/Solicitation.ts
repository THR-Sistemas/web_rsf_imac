import { IDocument } from 'services/http/document';
import { IActivity } from './Activity';
import { IDivision } from './Division';
import { IGroup } from './Group';
import { IProperties } from './Properties';
import { ISupportTable } from './SupportTable';
import { ITask } from './Task';

export interface ISolicitation {
  id: string;
  activity: IActivity;
  creation_date: string;
  division: IDivision;
  documents: IDocument[];
  group: IGroup;
  modified_date: string;
  property: IProperties;
  task: ITask;
  typology: ISupportTable;
}
