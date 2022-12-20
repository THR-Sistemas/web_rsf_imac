export interface ResponseErrors {
  errors?: {
    [key: string]: string[];
  };
}

export const parseErrors = (errors?: ResponseErrors) => {
  if (!errors) return 'Ocorreu um erro';

  return Object.values(errors)?.join('; ');
};
