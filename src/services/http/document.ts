import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { ISupportTable } from 'types/SupportTable';

export interface IDocumentQuery {
  activity?: string;
  active?: boolean;
}

export interface IDocument {
  name: string;
  file: string;
  type: string;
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

export const postDocument = async (body?: IDocument) => {
  const documentApi = getAxios();

  const response = await documentApi.post<ISupportTable[]>(
    ENDPOINTS.postDocument,
    body,
  );

  return response.data;
};
