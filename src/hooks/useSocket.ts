import { NotificationContext } from 'contexts/Notifications/NotificationsContext';
import { useContext } from 'react';

export const useSocket = () => {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }

  return context;
};
