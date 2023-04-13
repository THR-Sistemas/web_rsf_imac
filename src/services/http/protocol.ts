import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IPaginate } from 'types/Pagination';
import { PersonalLicenseOrderingType } from 'types/Protocol';
import { IAnalyzeProtocol, IGetAllLicenses, IProtocol } from 'types/Protocol';
import { ProtocolEnum } from 'utils/enums/protocols.enum';

interface IGetAllProtocolsQuery {
  limit?: number;
  offset?: number;
  template_type?: ProtocolEnum;
}

export interface IGetAllLicensesQuery {
  limit?: number;
  offset?: number;
  activity?: string;
  license_number?: string;
  license_validity_date?: string;
  signature_date?: string;
  status?: string;
  task?: string;
  typology?: string;
  ordering?: PersonalLicenseOrderingType;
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

export const getPersonalLicenses = async (query: IGetAllLicensesQuery) => {
  const licenseApi = getAxios();

  const response = await licenseApi.get<IPaginate<IGetAllLicenses>>(
    ENDPOINTS.taskProtocol,
    {
      params: { ...query },
    },
  );

  return response.data;
};

export const getMyPersonalLicenses = async (query: IGetAllLicensesQuery) => {
  const licenseApi = getAxios();

  const response = await licenseApi.get<IPaginate<IGetAllLicenses>>(
    ENDPOINTS.myTasksProtocol,
    {
      params: { ...query },
    },
  );

  return response.data;
};
