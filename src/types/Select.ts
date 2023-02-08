export interface ISelectOption<T = any> {
  value: T;
  label: string;
  color?: string;
  isFixed?: boolean;
  isDisabled?: boolean;
}
