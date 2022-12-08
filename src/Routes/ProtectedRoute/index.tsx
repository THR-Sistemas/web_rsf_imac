import { useContext } from 'react';
import { AuthContext } from 'contexts/Auth/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  const { user } = useContext(AuthContext);
  const token: string | null = localStorage.getItem('accessToken');

  console.log('user');
  console.log(user);

  return user && token ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
