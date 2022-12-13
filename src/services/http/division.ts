import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IDivision } from 'types/Division';

export const getDivisionList = async (queryParams?: any) => {
  const activityDivisionApi = getAxios();

  const response = await activityDivisionApi.get<IDivision[]>(
    ENDPOINTS.activityDivisionList,
    {
      params: {
        ...queryParams,
      },
    },
  );

  return response.data;
};
