export interface ITask {
  id: string;
  creation_date?: string;
  modified_date?: string;
  code: number;
  status: string;
  process: string;
  dispatch: string;
  property: string;
  organization_unit: string;
  solicitation: string;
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
