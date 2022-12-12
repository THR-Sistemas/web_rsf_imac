import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';

export interface IUserPut {
  name?: string;
  email?: string;
  identity_document?: string;
  ssp?: string;
  birth_date?: string;
  mobile_number?: string;
  is_superuser?: boolean;
  is_staff?: boolean;
  is_active?: boolean;
}

export const getMyUser = async () => {
  const usersApi = getAxios();

  const response = await usersApi.get<any>(ENDPOINTS.myUser);

  return response.data;
};

export const putUser = async (username: string, dataToChange: IUserPut) => {
  const usersApi = getAxios();

  const response = await usersApi.put<any>(
    ENDPOINTS.putUser(username),
    dataToChange,
  );
  console.log('response no services', response);

  return response.data;
};

export const newUser = async (userBody: any) => {
  const usersApi = getAxios();

  const response = await usersApi.post<any>(ENDPOINTS.users, userBody);

  return response.data;
};
