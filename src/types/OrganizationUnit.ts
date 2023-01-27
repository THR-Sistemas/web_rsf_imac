export interface IOrganizationUnit {
  id: number;
  uuid: string;
  creation_date: string;
  modified_date: string;
  name: string;
  lft: number;
  rght: number;
  tree_id: number;
  level: number;
  parent: number;
  institution: string;
}
