export interface INotification {
  id: string;
  type_display: string;
  notification_type: string;
  header: string;
  created_date: string;
  content: string;
  read: boolean;
  user: number;
}

export type NotificationOrderingType =
  | 'date'
  | '-date'
  | 'title'
  | '-title'
  | 'author'
  | '-author'
  | 'wasRead'
  | '-wasRead';
