import { useEffect } from 'react';
import { socket } from 'socket';
import Routing from '../../routes';

function App() {
  useEffect(() => {
    return () => {
      socket.disconnect();
    };
  }, []);

  return <Routing />;
}

export default App;
