export interface IActivity {
  id: string;
  documents: any[];
  creation_date: string;
  modified_date: string;
  name: string;
  active: boolean;
  group: string;
}

export interface IActivityPost {
  name: string;
  active?: boolean;
  group: string;
}
