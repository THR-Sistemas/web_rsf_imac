import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IPropertiesPaginate } from 'types/Properties';

export interface IPropertyQuery {
  limit?: number;
  name?: string;
  offset?: number;
  type?: string;
}

export const getProperties = async (queryParams?: IPropertyQuery) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.get<IPropertiesPaginate>(
    ENDPOINTS.properties,
    {
      params: {
        ...queryParams,
      },
    },
  );

  return response.data;
};

export const getPropertyLicenses = async (queryParams?: IPropertyQuery) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.get<IPropertiesPaginate>(
    ENDPOINTS.properties,
    {
      params: {
        ...queryParams,
      },
    },
  );

  return response.data;
};
