import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IOpinion } from 'types/Opinion';
import { IPaginate } from 'types/Pagination';

export interface IGetAllOpinions {
  id?: string;
  creation_date?: string;
  modified_date?: string;
  text?: string;
  file?: string;
  name?: string;
  application_type?: string;
  task?: string;
  limit?: number;
  offset?: number;
}

export interface IPostOpinion {
  text?: string;
  file?: string;
  name?: string;
  application_type: string;
  task: string;
}

export const getAllOpinions = async (query: IGetAllOpinions) => {
  const opinionApi = getAxios();

  const response = await opinionApi.get<IPaginate<IGetAllOpinions>>(
    ENDPOINTS.taskOpinion,
    { params: { ...query } },
  );

  return response.data;
};

export const getOpinionById = async (id: string) => {
  const opinionApi = getAxios();

  const response = await opinionApi.get<IPaginate<IGetAllOpinions>>(
    ENDPOINTS.taskOpinionById(id),
  );

  return response.data;
};

export const postOpinion = async (body: IPostOpinion) => {
  const taskApi = getAxios();

  const response = await taskApi.post<IOpinion>(ENDPOINTS.taskOpinion, body);

  return response.data;
};
