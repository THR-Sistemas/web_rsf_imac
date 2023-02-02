import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import { IPaginate } from 'types/Pagination';

export interface IOrganizationUnitPostBody {
  name: string;
  parent: string | null;
  institution: string;
}

interface IGetAllOrganizationUnits {
  id?: string;
  limit?: number;
  offset?: number;
  institution?: string;
  level?: number;
}

export const getOrganizationUnits = async (query: IGetAllOrganizationUnits) => {
  const organizationUnitsApi = getAxios();
  const response = await organizationUnitsApi.get<
    IPaginate<IOrganizationUnit> | IOrganizationUnit[]
  >(ENDPOINTS.organizationUnit, { params: { ...query } });
  return response.data;
};

export const postOrganizationUnit = async (body: IOrganizationUnitPostBody) => {
  const organizationUnitApi = getAxios();

  const response = await organizationUnitApi.post<IOrganizationUnit>(
    ENDPOINTS.organizationUnit,
    body,
  );

  return response.data;
};

export const patchOrganizationUnit = async (
  organizationUnit: Partial<IOrganizationUnitPostBody>,
  organizationUnitId: string,
) => {
  const organizationUnitApi = getAxios();

  const response = await organizationUnitApi.patch<IOrganizationUnit>(
    ENDPOINTS.organizationUnitById(organizationUnitId),
    organizationUnit,
  );

  return response.data;
};

export const getOrganizationUnitChildrenById = async (
  organizationUnitId: string,
) => {
  const organizationUnitApi = getAxios();

  const response = await organizationUnitApi.get<IOrganizationUnit[]>(
    ENDPOINTS.organizationUnitChildrenById(organizationUnitId),
  );

  return response.data;
};

export const deleteOrganizationUnit = async (organizationUnitId: string) => {
  const organizationUnitApi = getAxios();

  const response = await organizationUnitApi.delete<{}>(
    ENDPOINTS.organizationUnitById(organizationUnitId),
  );

  return response.data;
};
