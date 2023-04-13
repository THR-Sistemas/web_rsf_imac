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
      console.log(`got event ${event.data}`);
      const messageParsed = JSON.parse(event.data);
      if (isNaN(messageParsed.message)) return;
      setNotificationsNumber(+messageParsed.message);
      toast.success('Nova notificação!');
    };

    // Add the event listener when the component mounts.
    socket?.addMessageListener(catchAllListener);
    console.log(socket);

    return () => {
      socket?.removeAllMessageListeners();
    };
  }, [socket]);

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
