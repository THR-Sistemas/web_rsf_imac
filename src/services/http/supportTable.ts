import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { ISupportTable } from 'types/SupportTable';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';

export interface ISupportTableQuery {
  type: SupportTableEnum;
  active: boolean;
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
