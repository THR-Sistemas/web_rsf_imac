import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import {
  ICategory,
  IConditional,
  ConditionalOrderingType,
  ConditionalCategoryOrderingType,
} from 'types/Conditional';
import { IPaginate } from 'types/Pagination';

export interface IConditionalQuery {
  code?: number | null;
  active?: boolean;
  offset?: number;
  limit?: number;
  category?: string;
  type?: 'A' | 'M' | 'D';
  frequency?: string;
  deadline?: string;
  file?: string;
  ordering?: ConditionalOrderingType;
}

export interface IConditionalCategoriesQuery {
  offset?: number;
  limit?: number;
  name?: string;
  active?: boolean | null;
  ordering?: ConditionalCategoryOrderingType;
}

export interface IConditionalBody {
  name: string;
  active?: boolean;
}

export const getConditionalCategories = async (
  query: IConditionalCategoriesQuery,
) => {
  const ownerApi = getAxios();

  const response = await ownerApi.get<IPaginate<ICategory>>(
    ENDPOINTS.conditionalCategories,
    {
      params: { ...query },
    },
  );

  return response.data;
};

export const getConditional = async (query: IConditionalQuery) => {
  const ownerApi = getAxios();

  const response = await ownerApi.get<IPaginate<IConditional>>(
    ENDPOINTS.conditional,
    {
      params: { ...query },
    },
  );

  return response.data;
};

export const postConditionalCategory = async (body: IConditionalBody) => {
  const ownerApi = getAxios();

  const response = await ownerApi.post<IConditional>(
    ENDPOINTS.conditionalCategories,
    body,
  );

  return response.data;
};

export const updateConditionalCategory = async (
  body: Partial<IConditionalBody>,
  id: string,
) => {
  const ownerApi = getAxios();

  const response = await ownerApi.patch<IConditional>(
    ENDPOINTS.conditionalCategoriesById(id),
    body,
  );

  return response.data;
};

export const patchConditional = async (
  id: string,
  dataToChangeBody: Partial<IConditional>,
) => {
  const conditionalApi = getAxios();

  const response = await conditionalApi.patch<Partial<IConditional>>(
    ENDPOINTS.conditionalById(id),
    dataToChangeBody,
  );

  return response.data;
};

export const deleteConditional = async (id: string) => {
  const ownerApi = getAxios();

  const response = await ownerApi.delete<{}>(ENDPOINTS.conditionalById(id));

  return response.data;
};

export const postConditional = async (body: Partial<IConditional>) => {
  const conditionalApi = getAxios();

  const response = await conditionalApi.post<Partial<IConditional>>(
    ENDPOINTS.conditional,
    body,
  );

  return response.data;
};

export const getConditionalById = async (id: string) => {
  const conditionalApi = getAxios();

  const response = await conditionalApi.get<IConditional>(
    ENDPOINTS.conditionalById(id),
  );

  return response.data;
};

export const getCategoryById = async (id: string) => {
  const conditionalApi = getAxios();

  const response = await conditionalApi.get<ICategory>(
    ENDPOINTS.conditionalCategoriesById(id),
  );

  return response.data;
};

export const putConditional = async (
  id: string,
  dataToChangeBody: Partial<IConditional>,
) => {
  const conditionalApi = getAxios();

  const response = await conditionalApi.put<Partial<IConditional>>(
    ENDPOINTS.conditionalById(id),
    dataToChangeBody,
  );

  return response.data;
};
