import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { ILegalRepresentative } from 'types/LegalRepresentative';

export const postLegalRepresentative = async (body: ILegalRepresentative) => {
  const legalRepresentativeApi = getAxios();

  const response = await legalRepresentativeApi.post<ILegalRepresentative>(
    ENDPOINTS.legalRepresentative,
    body,
  );

  return response;
};
