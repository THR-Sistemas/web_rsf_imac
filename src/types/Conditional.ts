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

export type ConditionalOrderingType =
  | 'file'
  | '-file'
  | 'code'
  | '-code'
  | 'type'
  | '-type'
  | 'deadline'
  | '-deadline'
  | 'frequency'
  | '-frequency'
  | 'category'
  | '-category';

export type ConditionalCategoryOrderingType =
  | 'name'
  | '-name'
  | 'active'
  | '-active';
