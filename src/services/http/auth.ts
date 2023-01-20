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

  const response = await axios.post<{ access: string; refresh: string }>(
    ENDPOINTS.refreshToken,
  );

  const { access, refresh } = response.data;

  if (localStorage.getItem('refreshToken')) {
    localStorage.setItem('accessToken', access);
    localStorage.setItem('refreshToken', refresh);
  } else {
    sessionStorage.setItem('accessToken', access);
    sessionStorage.setItem('refreshToken', refresh);
  }
};
