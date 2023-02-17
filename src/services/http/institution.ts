import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { InstitutionProps } from 'types/Institution';
import { IPaginate } from 'types/Pagination';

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

interface IGetAllInstitutionQuery {
  limit?: number;
  offset?: number;
  is_active?: boolean;
}

export const getAllInstitutions = async (query: IGetAllInstitutionQuery) => {
  const usersApi = getAxios();

  const response = await usersApi.get<IPaginate<InstitutionProps>>(
    ENDPOINTS.institutions,
    {
      params: { ...query },
    },
  );

  return response.data;
};

export const newInstitution = async (
  institutionBody: Partial<InstitutionProps>,
) => {
  const institutionsApi = getAxios();

  const response = await institutionsApi.post<Partial<InstitutionProps>>(
    ENDPOINTS.institutions,
    institutionBody,
  );

  return response.data;
};

export const putInstitution = async (
  id: string,
  institution: Partial<InstitutionProps>,
) => {
  const institutionsApi = getAxios();

  const response = await institutionsApi.put<Partial<InstitutionProps>>(
    ENDPOINTS.institutionById(id),
    institution,
  );

  return response.data;
};

export const patchInstitution = async (
  id: string,
  institution: Partial<InstitutionProps>,
) => {
  const institutionsApi = getAxios();

  const response = await institutionsApi.patch<Partial<InstitutionProps>>(
    ENDPOINTS.institutionById(id),
    institution,
  );

  return response.data;
};

export const deleteInstitution = async (id: string) => {
  const institutionsApi = getAxios();

  const response = await institutionsApi.delete<{}>(
    ENDPOINTS.institutionById(id),
  );

  return response.data;
};
