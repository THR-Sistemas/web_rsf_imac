import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { ITypology } from 'types/Typology';

interface IDocumentQuery {
  activity?: string;
  active?: boolean;
}

interface IDocument {
  name: string;
  file: string;
  type: string;
  solicitation: string;
}

export const getDocumentList = async (queryParams?: IDocumentQuery) => {
  const documentApi = getAxios();

  const response = await documentApi.get<ITypology[]>(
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

  const response = await documentApi.post<ITypology[]>(
    ENDPOINTS.postDocument,
    body,
  );

  return response.data;
};
