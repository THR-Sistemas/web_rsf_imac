import { AxiosError } from 'axios';

import { toast } from 'react-toastify';

export interface ResponseErrors {
  errors?: { [key: string]: string[] };

  message: string;
}

export const parseErrors = (errors?: AxiosError<ResponseErrors>) => {
  const errorData = errors?.response?.data;

  if (!errors || !errorData) return toast.error('Ocorreu um erro');

  Object.values(errorData).forEach((errorMessage) => {
    if (Array.isArray(errorMessage)) return toast.error(errorMessage[0]);

    toast.error(errorMessage);
  });
};
