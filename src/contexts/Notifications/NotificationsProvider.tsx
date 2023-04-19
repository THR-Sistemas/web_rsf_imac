import React, { useEffect, useState } from 'react';
import { NotificationContext } from './NotificationsContext';
import { toast } from 'react-toastify';
import { SocketWrapper } from 'socket';

const NotificationsProvider = ({ children }: { children: JSX.Element }) => {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [notificationsNumber, setNotificationsNumber] = useState<number>(0);
  const [socket, setSocket] = useState<SocketWrapper | undefined>(undefined);

  const clearSocket = () => {
    socket?.removeAllMessageListeners();
    socket?.close();
    setSocket(undefined);
  };

  useEffect(() => {
    const catchAllListener = (event: MessageEvent) => {
      setIsConnected(true);
      const messageParsed = JSON.parse(event.data);
      if (isNaN(messageParsed.message)) return;
      if (+messageParsed.message === notificationsNumber) return;
      if (+messageParsed.message > notificationsNumber)
        toast.success('Você possuí notificações não lidas!');
      setNotificationsNumber(+messageParsed.message);
    };

    // Add the event listener when the component mounts.
    socket?.addMessageListener(catchAllListener);

    return () => {
      socket?.removeAllMessageListeners();
    };
  }, [notificationsNumber, socket]);

  useEffect(() => {
    return () => {
      if (socket) {
        socket.close();
      }
    };
  }, [socket]);

  return (
    <NotificationContext.Provider
      value={{
        isConnected,
        notificationsNumber,
        socket,
        setSocket,
        clearSocket,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationsProvider;
