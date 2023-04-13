export interface INotification {
  id: string;
  type_display: string;
  notification_type: string;
  header: string;
  created_date: string;
  content: string;
  read: boolean;
  user_name: string;
}

export type NotificationOrderingType =
  | 'created_date'
  | '-created_date'
  | 'header'
  | '-header'
  | 'user'
  | '-user'
  | 'read'
  | '-read';
