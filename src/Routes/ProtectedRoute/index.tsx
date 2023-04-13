import { useContext, useEffect } from 'react';
import { AuthContext } from 'contexts/Auth/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';
import { useSocket } from 'hooks/useSocket';
import { initializeSocket } from 'socket';

const ProtectedRoute = () => {
  //Verify only if token exits, because route to verify token has a CORS problem
  const { getToken, getUser } = useContext(AuthContext);
  const { socket, setSocket } = useSocket();

  useEffect(() => {
    if (getUser() && !socket) {
      console.log(socket);

      const socketTemp = initializeSocket(`${getUser().uuid}/`);
      setSocket(socketTemp);
    }
  }, []);

  return !!getToken() ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
