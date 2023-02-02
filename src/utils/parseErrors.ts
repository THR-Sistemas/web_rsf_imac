import { AxiosError } from 'axios';

export interface ResponseErrors {
  // errors?: {  //   [key: string]: string[];  // };  message: string;
}

export const parseErrors = (errors?: AxiosError<ResponseErrors>) => {
  if (!errors) return 'Ocorreu um erro';
  return (
    (errors?.response?.data && Object.values(errors.response.data)[0][0]) ||
    'Ocorreu um erro'
  );
};
