import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IGroup } from 'types/Group';

export interface IGroupQuery {
  division?: string;
}

export const getGroupList = async (queryParams?: IGroupQuery) => {
  const activityApi = getAxios();

  const response = await activityApi.get<IGroup[]>(
    ENDPOINTS.activityGroupList,
    {
      params: {
        ...queryParams,
      },
    },
  );

  return response.data;
};
