import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IPaginate } from 'types/Pagination';
import { IRequirement } from 'types/Requirement';

export interface IGetAllRequirements {
  limit?: number;
  offset?: number;
  support_table?: string;
}

export const getAllRequirements = async (query: IGetAllRequirements) => {
  const requirementApi = getAxios();

  const response = await requirementApi.get<IPaginate<IRequirement>>(
    ENDPOINTS.requirement,
    {
      params: { ...query },
    },
  );

  return response.data;
};

export const getRequirementById = async (id: string) => {
  const requirementApi = getAxios();

  const response = await requirementApi.get<IRequirement>(
    ENDPOINTS.requirementById(id),
  );

  return response.data;
};

export const newRequirement = async (requirementBody: IRequirement) => {
  const requirementApi = getAxios();

  const response = await requirementApi.post<IRequirement>(
    ENDPOINTS.requirement,
    requirementBody,
  );

  return response.data;
};

export const putRequirement = async (
  id: string,
  requirement: Partial<IRequirement>,
) => {
  const requirementApi = getAxios();

  const response = await requirementApi.put<IRequirement>(
    ENDPOINTS.requirementById(id),
    requirement,
  );

  return response.data;
};

export const patchRequirement = async (
  id: string,
  Requirement: Partial<IRequirement>,
) => {
  const requirementApi = getAxios();

  const response = await requirementApi.patch<Partial<IRequirement>>(
    ENDPOINTS.requirementById(id),
    Requirement,
  );

  return response.data;
};

export const deleteRequirement = async (id: string) => {
  const requirementApi = getAxios();

  const response = await requirementApi.delete<{}>(
    ENDPOINTS.requirementById(id),
  );

  return response.data;
};
