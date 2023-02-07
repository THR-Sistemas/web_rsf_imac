import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import {
  ILegalRepresentative,
  ILegalRepresentativeDocument,
} from 'types/LegalRepresentative';

export interface ILegalRepresentativeDocumentRes
  extends ILegalRepresentativeDocument {
  creation_date: string;
  modified_date: string;
  id: string;
}

export const postLegalRepresentative = async (body: ILegalRepresentative) => {
  const legalRepresentativeApi = getAxios();

  const response = await legalRepresentativeApi.post<ILegalRepresentative>(
    ENDPOINTS.legalRepresentative,
    body,
  );

  return response.data;
};

export const postLegalRepresentativeDocument = async (
  body: ILegalRepresentativeDocument,
) => {
  const legalRepresentativeApi = getAxios();

  const response =
    await legalRepresentativeApi.post<ILegalRepresentativeDocumentRes>(
      ENDPOINTS.localDocument,
      body,
    );

  return response.data;
};
