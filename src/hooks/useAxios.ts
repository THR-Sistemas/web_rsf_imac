import Axios, { AxiosError, AxiosRequestConfig } from 'axios';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { STATUS_CODE, TIME_TO_REDIRECT } from 'utils/constants';

// interface IAxiosConfig extends AxiosRequestConfig {
//   retry?: boolean;
// }

// const redirect = (path: string) =>
//   setTimeout(() => (window.location.href = path), TIME_TO_REDIRECT);

// Default config options
const defaultOptions = {
  baseURL: process.env.REACT_APP_BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
};

export function createAxiosInstance() {
  const axios = Axios.create(defaultOptions);

  axios.interceptors.request.use(
    (config: AxiosRequestConfig) => {
      const token =
        localStorage.getItem('accessToken') ||
        sessionStorage.getItem('accessToken');
      if (token && config.headers)
        config.headers.Authorization = `Bearer ${token}`;

      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );

  axios.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      if (error?.response?.status === STATUS_CODE.Unauthorized) {
        // const originalConfig = error.config as IAxiosConfig;
        // if (!originalConfig.retry) {
        //   originalConfig.retry = true;
        //   await refreshToken();
        //   return axios(originalConfig);
        // }
        // authManager.clear();
        // redirect(ROUTES.login);
      }

      return Promise.reject(error);
    },
  );

  return axios;
}

export default function useAxios() {
  return createAxiosInstance();
}

export function getAxios() {
  return createAxiosInstance();
}
