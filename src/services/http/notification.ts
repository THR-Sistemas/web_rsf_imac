import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { INotification, NotificationOrderingType } from 'types/Notification';
import { IPaginate } from 'types/Pagination';

export interface IGetAllNotificationsQuery {
  limit?: number;
  offset?: number;
  read?: boolean | null;
  user?: string;
  user_id?: string;
  header?: string;
  year?: string;
  month?: string;
  day?: string;
  ordering?: NotificationOrderingType;
}

export const getAllNotifications = async (query: IGetAllNotificationsQuery) => {
  const notificationApi = getAxios();

  const response = await notificationApi.get<IPaginate<INotification>>(
    ENDPOINTS.notification,
    {
      params: { ...query },
    },
  );

  return response.data;
};

export const getMyNotifications = async (query: IGetAllNotificationsQuery) => {
  const notificationApi = getAxios();

  const response = await notificationApi.get<IPaginate<INotification>>(
    ENDPOINTS.myNotification,
    {
      params: { ...query },
    },
  );

  return response.data;
};

export const putNotification = async (
  notificationId: string,
  notification: Partial<INotification>,
) => {
  const notificationApi = getAxios();

  const response = await notificationApi.put<INotification>(
    ENDPOINTS.notificationById(notificationId),
    notification,
  );

  return response.data;
};

export const patchActivity = async (
  notificationId: string,
  notification: Partial<INotification>,
) => {
  const notificationApi = getAxios();

  const response = await notificationApi.patch<INotification>(
    ENDPOINTS.notificationById(notificationId),
    notification,
  );

  return response.data;
};
