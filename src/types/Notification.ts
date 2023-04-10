export interface INotification {
  id: number;
  title: string;
  message: string;
  author: string;
  date: string;
  wasRead: boolean;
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
