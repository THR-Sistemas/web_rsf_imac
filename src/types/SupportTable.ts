export interface ISupportTable {
  id: string;
  date_validity: string;
  creation_date: string;
  modified_date: string;
  name: string;
  active: boolean;
  validity: number;
  type: string;
  code?: string | null;
}
