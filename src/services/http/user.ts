import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';

export const getMyUser = async () => {
  const usersApi = getAxios();

  const response = await usersApi.get<any>(ENDPOINTS.myUser);
  console.log('response no services', response);

  return response.data;
};

export const newUser = async (userBody: any) => {
  const usersApi = getAxios();

  const response = await usersApi.post<any>(ENDPOINTS.users, userBody);

  return response.data;
};
