import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';

export interface IPropertyQuery {
  limit?: number;
  name?: string;
  offset?: number;
  type?: string;
}

export const getProperties = async (queryParams?: IPropertyQuery) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.get<any>(ENDPOINTS.properties, {
    params: {
      ...queryParams,
    },
  });

  return response.data;
};
