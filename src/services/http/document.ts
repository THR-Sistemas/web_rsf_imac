import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { ISupportTable } from 'types/SupportTable';

export interface IDocumentQuery {
  activity?: string;
  active?: boolean;
}

export interface IFrameworkSolicitationDocumentQuery {
  id?: string;
  limit?: string;
  name?: string;
  offset?: string;
  solicitation?: string;
}

export interface IDocument {
  id?: string;
  name: string;
  file: string;
  application_type: string;
  solicitation: string;
}

export const getDocumentList = async (queryParams?: IDocumentQuery) => {
  const documentApi = getAxios();

  const response = await documentApi.get<ISupportTable[]>(
    ENDPOINTS.activityDocumentList,
    {
      params: {
        ...queryParams,
      },
    },
  );

  return response.data;
};

export const getFrameworkSolicitationDocument = async (
  queryParams?: IFrameworkSolicitationDocumentQuery,
) => {
  const activityDivisionApi = getAxios();

  const response = await activityDivisionApi.get<IDocument[]>(
    ENDPOINTS.frameworkSolicitationDocument,
    {
      params: {
        ...queryParams,
      },
    },
  );

  return response.data;
};

export const postDocument = async (body?: IDocument) => {
  const documentApi = getAxios();

  const response = await documentApi.post<ISupportTable[]>(
    ENDPOINTS.frameworkSolicitationDocument,
    body,
  );

  return response.data;
};
