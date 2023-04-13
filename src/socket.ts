export class SocketWrapper {
  private socket: WebSocket;

  private listeners: Set<(event: MessageEvent) => void>;

  constructor(url: string) {
    this.socket = new WebSocket(url);
    this.listeners = new Set();
  }

  sendMessage(message: string) {
    this.socket.send(JSON.stringify(message));
  }

  addMessageListener(listener: (event: MessageEvent) => void) {
    this.socket.addEventListener('message', listener);
    this.listeners.add(listener);
  }

  removeAllMessageListeners() {
    for (const listener of this.listeners) {
      this.socket.removeEventListener('message', listener);
    }
    this.listeners.clear();
  }

  close() {
    this.socket.close();
  }
}

const URL = process.env.REACT_APP_BACKEND_WEBSOCKET_URL!;

let userSocket: SocketWrapper | null = null;

export const initializeSocket = (roomName: string) => {
  if (userSocket) {
    userSocket.close();
  }
  userSocket = new SocketWrapper(URL + roomName);
  return userSocket;
};

export const getUserSocket = () => {
  if (!userSocket) {
    throw new Error('User socket not initialized');
  }
  return userSocket;
};
