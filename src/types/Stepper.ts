import { ReactElement } from 'react';

export interface ISteps {
  content: ReactElement;
  header: string;
}

export interface IStepsProps<T = any> {
  defaultValue?: T;
  isDisabled?: boolean;
}
