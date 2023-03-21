import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IActivity, IActivityPost } from 'types/Activity';

export interface IActivityQuery {
  group?: string;
}

export interface IActivityDocument {
  name: string;
  format?: string;
  active?: boolean;
  activity: string;
}

export interface IActivityGroupPost {
  name: string;
  active?: boolean;
  division: string;
}

export interface IActivityGroupRes {
  id: string;
  activities: IActivity[];
  creation_date: string;
  modified_date: string;
  name: string;
  active: boolean;
  division: string;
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

export const postActivity = async (activity?: IActivityPost) => {
  const activityApi = getAxios();

  const response = await activityApi.post<IActivity>(
    ENDPOINTS.activityList,
    activity,
  );

  return response.data;
};

export const putActivity = async (
  activityId: string,
  activity: Partial<IActivity>,
) => {
  const activityApi = getAxios();

  const response = await activityApi.put<IActivity>(
    ENDPOINTS.activityById(activityId),
    activity,
  );

  return response.data;
};

export const patchActivity = async (
  activityId: string,
  activity: Partial<IActivityPost>,
) => {
  const activityApi = getAxios();

  const response = await activityApi.patch<IActivity>(
    ENDPOINTS.activityById(activityId),
    activity,
  );

  return response.data;
};

export const postActivityDocument = async (
  activityDocument?: IActivityDocument,
) => {
  const activityApi = getAxios();

  const response = await activityApi.post<IActivity>(
    ENDPOINTS.activityDocumentList,
    activityDocument,
  );

  return response.data;
};

export const patchActivityDocument = async (
  activity: Partial<IActivityDocument>,
  activityId: string,
) => {
  const activityApi = getAxios();

  const response = await activityApi.patch<IActivity>(
    ENDPOINTS.activityDocumentById(activityId),
    activity,
  );

  return response.data;
};

export const postActivityGroup = async (activityGroup?: IActivityGroupPost) => {
  const activityApi = getAxios();

  const response = await activityApi.post<IActivityGroupRes>(
    ENDPOINTS.activityGroupList,
    activityGroup,
  );

  return response.data;
};

export const patchActivityGroup = async (
  activity: Partial<IActivityGroupPost>,
  activityId: string,
) => {
  const activityApi = getAxios();

  const response = await activityApi.patch<IActivityGroupRes>(
    ENDPOINTS.activityGroupById(activityId),
    activity,
  );

  return response.data;
};
