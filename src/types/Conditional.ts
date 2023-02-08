export interface IConditional {
  id: string;
  code?: number;
  code_str: string;
  type: string;
  type_name: string;
  deadline: number;
  frequency: number;
  category: ICategory;
  title: string;
  file: string;
  active: boolean;
}

export interface ICategory {
  id: string;
  name: string;
  active: boolean;
}
