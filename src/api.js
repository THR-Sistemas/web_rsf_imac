import axios from 'acios';

export const api = axios.create({
  baseURL: 'http://localhost:5000/usuarios',
});
