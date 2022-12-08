import React, { useEffect, useRef, useState } from 'react';
import { NotificationContext } from './NotificationsContext';

const WEBSOCKET_ENDPOINT: string =
  'wss://demo.piesocket.com/v3/channel_123?api_key=VCXCEuvhGcBDP7XhiJJUDvR1e1D3eiVjgZ9VRiaV&notify_self';

const NotificationsProvider = ({ children }: { children: JSX.Element }) => {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [notificationsNumber, setNotificationsNumber] = useState<number>(0);

  const websocket = useRef<WebSocket | null>(null);

  useEffect(() => {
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

    socket.onclose = (e) => {
      console.log(e);
      setIsConnected(false);
    };
  }, []);

  return (
    <NotificationContext.Provider
      value={{ isConnected, notificationsNumber, websocket: websocket.current }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationsProvider;
