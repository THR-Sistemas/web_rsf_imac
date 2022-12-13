import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IActivity } from 'types/Activity';

interface IActivityQuery {
  group?: string;
}

export const getActivityList = async (queryParams?: IActivityQuery) => {
  const activityApi = getAxios();

  const response = await activityApi.get<IActivity[]>(ENDPOINTS.activityList, {
    params: {
      ...queryParams,
    },
  });

  return response.data;
};
