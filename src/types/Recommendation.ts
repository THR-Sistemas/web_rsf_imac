export interface IRecommendation {
  id?: string;
  title: string;
  file: string;
  code: number;
  code_str: string;
  creation_date: string;
  modified_date: string;
  active: boolean;
}

export type RecommendationOrderingType =
  | 'active'
  | '-active'
  | 'file'
  | '-file';
