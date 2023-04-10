import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IOwners } from 'types/Owner';
import { IDocument } from './document';

export interface IOwnerDocument {
  file: string;
  application_type: string;
  name: string;
  owner: string;
}

export const postOwner = async (body: IOwners) => {
  const ownerApi = getAxios();

  const response = await ownerApi.post<IOwners>(ENDPOINTS.owner, body);

  return response.data;
};

export const patchOwner = async (id: string, body: Partial<IOwners>) => {
  const ownerApi = getAxios();

  const response = await ownerApi.patch<IOwners>(ENDPOINTS.ownerById(id), body);

  return response.data;
};

export const getOwnerById = async (id: string) => {
  const ownerApi = getAxios();

  const response = await ownerApi.get<IOwners>(ENDPOINTS.ownerById(id));

  return response.data;
};

export const deleteOwner = async (id: string) => {
  const ownerApi = getAxios();

  const response = await ownerApi.delete<{}>(ENDPOINTS.ownerById(id));

  return response.data;
};

export const getOwnerDocumentByID = async (id: string) => {
  const documentApi = getAxios();

  const response = await documentApi.get<IDocument>(
    ENDPOINTS.ownerDocumentById(id),
  );

  return response.data;
};

export const postOwnerDocument = async (body?: IOwnerDocument) => {
  const documentApi = getAxios();

  const response = await documentApi.post<IOwnerDocument>(
    ENDPOINTS.ownerDocument,
    body,
  );

  return response.data;
};

export const patchOwnerDocument = async (
  id: string,
  body: Partial<IOwnerDocument>,
) => {
  const documentApi = getAxios();

  const response = await documentApi.patch<IOwnerDocument>(
    ENDPOINTS.ownerDocumentById(id),
    body,
  );

  return response.data;
};
