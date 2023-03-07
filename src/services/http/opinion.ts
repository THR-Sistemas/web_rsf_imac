import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IOpinion } from 'types/Opinion';

export interface IPostOpinion {
  text: string;
  file?: string;
  application_type: string;
  task: string;
}

export const postOpinion = async (body: IPostOpinion) => {
  const taskApi = getAxios();

  const response = await taskApi.post<IOpinion>(ENDPOINTS.taskOpinion, body);

  return response.data;
};
