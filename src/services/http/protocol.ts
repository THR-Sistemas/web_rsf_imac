import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IPaginate } from 'types/Pagination';
import { IAnalyzeProtocol, IProtocol } from 'types/Protocol';
import { ProtocolEnum } from 'utils/enums/protocols.enum';

interface IGetAllProtocolsQuery {
  limit?: number;
  offset?: number;
  template_type?: ProtocolEnum;
}

export const getAllProtocols = async (query: IGetAllProtocolsQuery) => {
  const protocolApi = getAxios();

  const response = await protocolApi.get<IPaginate<IProtocol>>(
    ENDPOINTS.template,
    {
      params: { ...query },
    },
  );

  return response.data;
};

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

export const postAnalyzeProtocol = async (protocol?: IAnalyzeProtocol) => {
  const protocolApi = getAxios();

  const response = await protocolApi.post<IAnalyzeProtocol>(
    ENDPOINTS.taskProtocol,
    protocol,
  );

  return response.data;
};
