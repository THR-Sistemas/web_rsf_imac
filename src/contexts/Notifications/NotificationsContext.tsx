import { Dispatch, createContext } from 'react';
import { SocketWrapper } from 'socket';

type NotificationContextType = {
  isConnected: boolean;
  notificationsNumber: number;
  socket?: SocketWrapper;
  setSocket: Dispatch<React.SetStateAction<SocketWrapper | undefined>>;
  clearSocket: () => void;
};

export const NotificationContext = createContext<NotificationContextType>(
  {} as NotificationContextType,
);
