import { createContext } from 'react';

type NotificationContextType = {
  isConnected: boolean;
  notificationsNumber: number;
  websocket: WebSocket | null;
};

export const NotificationContext = createContext<NotificationContextType>(
  {} as NotificationContextType,
);
