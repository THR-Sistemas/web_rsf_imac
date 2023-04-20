import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IPaginate } from 'types/Pagination';
import {
  ITask,
  SolicitationStatusOrderingType,
  TaskOrderingType,
} from 'types/Task';

export interface IGetAllTasks {
  offset?: number;
  limit?: number;
  year?: string;
  month?: string;
  day?: string;
  code?: string;
  process?: string;
  process_number?: string;
  property?: string;
  status?: SolicitationStatusOrderingType;
  organization_unit?: string;
  organization_unit_in?: string;
  dispatch?: string;
  ordering?: TaskOrderingType;
}

export interface IDispatch {
  text: string;
  file: string;
  task: string;
  organization_unit: string;
}

export interface IProtocolPdf {
  file: string;
}

export interface ILicensePdf {
  file: string;
}

interface IDivisionProcesses {
  divisao: string;
  qtda: number;
}

export interface IDashboard {
  processos_abertos: number;
  processos_andamento: number;
  processos_divisao: IDivisionProcesses[];
  processos_divisao_qtda: IDivisionProcesses[];
  processos_emitidos: IDivisionProcesses[];
  processos_media: IDivisionProcesses[];
}

export interface ITaskTemplate {
  licenca: string;
  termo_de_compromisso: string;
  modelo_de_publicacao: string;
  termos_de_encerramento: string;
}

export const getAllTasks = async (query: IGetAllTasks) => {
  const taskApi = getAxios();

  const response = await taskApi.get<IPaginate<ITask>>(ENDPOINTS.task, {
    params: { ...query },
  });

  return response.data;
};

// get my tasks by organization unit
export const getMyTasks = async (query: IGetAllTasks) => {
  const taskApi = getAxios();

  const response = await taskApi.get<IPaginate<ITask>>(ENDPOINTS.myTasks, {
    params: { ...query },
  });

  return response.data;
};

// get my tasks by user properties
export const getMyTasksByUser = async (query: IGetAllTasks) => {
  const taskApi = getAxios();

  const response = await taskApi.get<IPaginate<ITask>>(
    ENDPOINTS.myTasksByUser,
    {
      params: { ...query },
    },
  );

  return response.data;
};

export const getTaskById = async (id: string) => {
  const taskApi = getAxios();

  const response = await taskApi.get<ITask>(ENDPOINTS.taskById(id));

  return response.data;
};

export const getTaskByQRCodeId = async (id: string) => {
  const taskApi = getAxios();

  const response = await taskApi.get<ITask>(ENDPOINTS.taskByQRCodeId(id));

  return response.data;
};

export const newTask = async (taskBody: ITask) => {
  const taskApi = getAxios();

  const response = await taskApi.post<ITask>(ENDPOINTS.task, taskBody);

  return response.data;
};

export const putTask = async (id: string, task: Partial<ITask>) => {
  const taskApi = getAxios();

  const response = await taskApi.put<ITask>(ENDPOINTS.taskById(id), task);

  return response.data;
};

export const patchTask = async (id: string, task: Partial<ITask>) => {
  const taskApi = getAxios();

  const response = await taskApi.patch<Partial<ITask>>(
    ENDPOINTS.taskById(id),
    task,
  );

  return response.data;
};

export const deleteTask = async (id: string) => {
  const taskApi = getAxios();

  const response = await taskApi.delete<{}>(ENDPOINTS.taskById(id));

  return response.data;
};

export const newDispatch = async (dispatchBody: IDispatch) => {
  const dispatchApi = getAxios();

  const response = await dispatchApi.post<IDispatch>(
    ENDPOINTS.dispatch,
    dispatchBody,
  );

  return response.data;
};

export const getProtocolPdfById = async (id: string) => {
  const protocolPdfApi = getAxios();

  const response = await protocolPdfApi.get<IProtocolPdf>(
    ENDPOINTS.protocolPdfById(id),
  );

  return response.data;
};

export const getLicensePdfById = async (id: string) => {
  const licensePdfApi = getAxios();

  const response = await licensePdfApi.get<ILicensePdf>(
    ENDPOINTS.licensePdfById(id),
  );

  return response.data;
};

export const getDashboardByOrganizationId = async (id: string) => {
  const dashboardApi = getAxios();

  const response = await dashboardApi.get<IDashboard>(
    ENDPOINTS.dashboardByOrganizationId(id),
  );

  return response.data;
};

export const getTaskTemplateById = async (id: string) => {
  const taskApi = getAxios();

  const response = await taskApi.get<ITaskTemplate>(
    ENDPOINTS.taskTemplateById(id),
  );

  return response.data;
};
