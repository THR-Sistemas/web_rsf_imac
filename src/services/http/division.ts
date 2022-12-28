import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IDivision } from 'types/Division';

export interface IDivisionPost {
  name: string;
  active: boolean;
}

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

export const postActivityDivision = async (division: IDivisionPost) => {
  const activityDivisionApi = getAxios();

  const response = await activityDivisionApi.post<IDivision>(
    ENDPOINTS.activityDivisionList,
    division,
  );

  return response.data;
};

export const patchActivityDivision = async (
  activity: Partial<IDivisionPost>,
  activityDivisionId: string,
) => {
  const activityDivisionApi = getAxios();

  const response = await activityDivisionApi.patch<IDivision>(
    ENDPOINTS.activityDivisionById(activityDivisionId),
    activity,
  );

  return response.data;
};
