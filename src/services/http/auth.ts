import { ENDPOINTS } from 'services/endpoints';
import Axios from 'axios';

export const refreshToken = async () => {
  const axios = Axios.create({
    baseURL: process.env.REACT_APP_BACKEND_URL,
    headers: {
      Authorization:
        'Bearer ' +
        (localStorage.getItem('refreshToken') ||
          sessionStorage.getItem('refreshToken')),
    },
  });

  const refresh =
    localStorage.getItem('refreshToken') ||
    sessionStorage.getItem('refreshToken');

  const response = await axios.post<{ access: string }>(
    ENDPOINTS.refreshToken,
    { refresh },
  );

  const { access } = response.data;

  if (localStorage.getItem('refreshToken')) {
    localStorage.setItem('accessToken', access);
  } else {
    sessionStorage.setItem('accessToken', access);
  }
};
