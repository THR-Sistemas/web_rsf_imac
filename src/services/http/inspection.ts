import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IInspection } from 'types/Inspection';
import { IPaginate } from 'types/Pagination';

export interface IGetAllInspections {
  id?: string;
  creation_date?: string;
  modified_date?: string;
  text?: string;
  task?: string;
  limit?: number;
  offset?: number;
}

export interface IPostInspection {
  text?: string;
  task: string;
}

export interface IInspectionDocument {
  id?: string;
  name?: string;
  creation_date?: string;
  modified_date?: string;
  file?: string;
  application_type?: string;
  inspection?: string;
  limit?: number;
  offset?: number;
}

export const getAllInspections = async (query: IGetAllInspections) => {
  const inspectionApi = getAxios();

  const response = await inspectionApi.get<IPaginate<IGetAllInspections>>(
    ENDPOINTS.taskInspection,
    { params: { ...query } },
  );

  return response.data;
};

export const getAllInspectionsDocument = async (query: IInspectionDocument) => {
  const inspectionApi = getAxios();

  const response = await inspectionApi.get<IPaginate<IInspectionDocument>>(
    ENDPOINTS.taskInspectionDocument,
    { params: { ...query } },
  );

  return response.data;
};

export const getInspectionById = async (id: string) => {
  const inspectionApi = getAxios();

  const response = await inspectionApi.get<IPaginate<IGetAllInspections>>(
    ENDPOINTS.taskInspectionById(id),
  );

  return response.data;
};

export const getInspectionDocumentById = async (id: string) => {
  const inspectionApi = getAxios();

  const response = await inspectionApi.get<IPaginate<IInspectionDocument>>(
    ENDPOINTS.taskInspectionDocumentById(id),
  );

  return response.data;
};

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
