import { useContext } from 'react';
import { AuthContext } from 'contexts/Auth/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  //Verify only if token exits, because route to verify token has a CORS problem
  const { getToken } = useContext(AuthContext);

  return !!getToken() ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
