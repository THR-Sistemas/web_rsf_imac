import { AuthContext } from 'contexts/Auth/AuthContext';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { NotificationContext } from './NotificationsContext';

const WEBSOCKET_ENDPOINT: string = '';

const NotificationsProvider = ({ children }: { children: JSX.Element }) => {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [notificationsNumber, setNotificationsNumber] = useState<number>(0);

  const { getUser } = useContext(AuthContext);

  const websocket = useRef<WebSocket | null>(null);

  const setupWebSocket = () => {
    const socket = new WebSocket(WEBSOCKET_ENDPOINT);

    socket.onopen = () => {
      websocket.current = socket;
      setIsConnected(true);
    };

    socket.onmessage = (e: MessageEvent) => {
      const notificationsNumberParsed = parseInt(e.data);

      if (!isNaN(notificationsNumberParsed)) {
        setNotificationsNumber(notificationsNumberParsed);
      }
    };

    socket.onclose = () => {
      setIsConnected(false);
    };
  };

  useEffect(() => {
    if (getUser() && WEBSOCKET_ENDPOINT) setupWebSocket();
  }, [getUser]);

  return (
    <NotificationContext.Provider
      value={{ isConnected, notificationsNumber, websocket: websocket.current }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationsProvider;
