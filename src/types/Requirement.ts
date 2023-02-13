// export interface IRequirement {
//   typology: string;
//   file: string;
//   validity: number;
// }

export interface IRequirement {
  id?: string;
  name?: string;
  date_validity?: string;
  creation_date?: string;
  modified_date?: string;
  support_table: string;
  file: string;
  file_name: string;
  validity: number;
  file_type?: string;
}
