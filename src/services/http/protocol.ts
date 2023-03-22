import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IProtocol } from 'types/Protocol';

export const getProtocolById = async (id: string) => {
  const protocolApi = getAxios();

  const response = await protocolApi.get<IProtocol>(ENDPOINTS.templateById(id));

  return response.data;
};

export const postProtocol = async (protocol?: IProtocol) => {
  const protocolApi = getAxios();

  const response = await protocolApi.post<IProtocol>(
    ENDPOINTS.template,
    protocol,
  );

  return response.data;
};

export const putProtocol = async (
  protocolId: string,
  protocol: Partial<IProtocol>,
) => {
  const protocolApi = getAxios();

  const response = await protocolApi.put<IProtocol>(
    ENDPOINTS.templateById(protocolId),
    protocol,
  );

  return response.data;
};

export const patchActivity = async (
  protocolId: string,
  protocol: Partial<IProtocol>,
) => {
  const protocolApi = getAxios();

  const response = await protocolApi.patch<IProtocol>(
    ENDPOINTS.templateById(protocolId),
    protocol,
  );

  return response.data;
};
