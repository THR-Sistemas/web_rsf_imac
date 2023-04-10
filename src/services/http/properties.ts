import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import {
  IPropertiesPaginate,
  IPropertyLicenses,
  IPropertiesRegister,
  IPropertyLicensesPaginate,
  IProperties,
  PropertyOrderingType,
  PersonalLicenseOrderingType,
} from 'types/Properties';

export interface IPropertyQuery {
  year?: string;
  month?: string;
  day?: string;
  register_number?: string;
  name?: string;
  type?: string;
  city?: string;
  limit?: number;
  offset?: number;
  ordering?: PropertyOrderingType;
}

export interface IPropertyLicensesQuery {
  activity?: string;
  division?: string;
  group?: string;
  id?: string;
  property?: string;
  limit?: number;
  offset?: number;
}

export interface IPersonalLicensesQuery {
  issueDate?: string;
  proccessNumber?: string;
  dueDate?: string;
  status?: string;
  limit?: number;
  offset?: number;
  ordering?: PersonalLicenseOrderingType;
}

export const postProperties = async (body: IPropertiesRegister) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.post<IPropertiesRegister>(
    ENDPOINTS.properties,
    body,
  );

  return response.data;
};

export const patchProperty = async (
  id: string,
  body: Partial<IPropertiesRegister>,
) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.patch<IPropertiesRegister>(
    ENDPOINTS.propertyById(id),
    body,
  );

  return response.data;
};

export const putProperty = async (
  id: string,
  body: Partial<IPropertiesRegister>,
) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.put<IPropertiesRegister>(
    ENDPOINTS.propertyById(id),
    body,
  );

  return response.data;
};

export const postPropertiesPartial = async (
  body: Partial<IPropertiesRegister>,
) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.post<IPropertiesRegister>(
    ENDPOINTS.propertiesPartial,
    body,
  );

  return response.data;
};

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

export const getMyProperties = async (queryParams?: IPropertyQuery) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.get<IPropertiesPaginate>(
    ENDPOINTS.myProperties,
    {
      params: {
        ...queryParams,
      },
    },
  );

  return response.data;
};

export const getPropertyById = async (id: string) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.get<IProperties>(
    ENDPOINTS.propertyById(id),
  );

  return response.data;
};

export const getPropertyLicenses = async (
  queryParams?: IPropertyLicensesQuery,
) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.get<IPropertyLicensesPaginate>(
    ENDPOINTS.frameworkSolicitation,
    {
      params: {
        ...queryParams,
      },
    },
  );

  return response.data;
};

export const postPropertyLicenses = async (
  body: Partial<IPropertyLicenses>,
) => {
  const propertiesApi = getAxios();

  const response = await propertiesApi.post<any>(
    ENDPOINTS.frameworkSolicitation,
    body,
  );

  return response.data;
};
