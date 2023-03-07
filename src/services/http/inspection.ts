import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IInspection } from 'types/Inspection';

export interface IPostInspection {
  text: string;
  task: string;
}

export interface IInspectionDocument {
  id?: string;
  name: string;
  creation_date?: string;
  modified_date?: string;
  file: string;
  application_type: string;
  inspection: string;
}

export const postInspection = async (body: IPostInspection) => {
  const taskApi = getAxios();

  const response = await taskApi.post<IInspection>(
    ENDPOINTS.taskInspection,
    body,
  );

  return response.data;
};

export const postInspectionDocument = async (body: IInspectionDocument) => {
  const taskApi = getAxios();

  const response = await taskApi.post<IInspectionDocument>(
    ENDPOINTS.taskInspectionDocument,
    body,
  );

  return response.data;
};
