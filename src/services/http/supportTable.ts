import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { ISupportTable } from 'types/SupportTable';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';

export interface ISupportTableQuery {
  type: SupportTableEnum;
  active?: boolean;
}

export interface IPostSupportTable {
  name: string;
  type: string;
  validity: number;
  active: boolean;
  code?: string | null;
}

export const getSupportTable = async (queryParams: ISupportTableQuery) => {
  const supportTableApi = getAxios();

  const response = await supportTableApi.get<ISupportTable[]>(
    ENDPOINTS.supportTable,
    {
      params: {
        ...queryParams,
      },
    },
  );

  return response.data;
};

export const postSupportTable = async (supportTable: IPostSupportTable) => {
  const supportTableApi = getAxios();

  const response = await supportTableApi.post<ISupportTable>(
    ENDPOINTS.supportTable,
    supportTable,
  );

  return response.data;
};

export const patchSupportTable = async (
  supportTable: Partial<IPostSupportTable>,
  supportTableId: string,
) => {
  const supportTableApi = getAxios();

  const response = await supportTableApi.patch<ISupportTable>(
    ENDPOINTS.supportTableById(supportTableId),
    supportTable,
  );

  return response.data;
};
