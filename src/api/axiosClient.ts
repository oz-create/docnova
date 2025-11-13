import axios from 'axios';
import i18n from '../i18n'; 
import { callGlobalError } from '../components/errorHandling/MessageManager';

const axiosClient = axios.create({
  baseURL: "/",
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(config => {
  const token = localStorage.getItem('jwt');
  const currentLang = i18n.language || 'tr'; 

  if (token) config.headers['R-Auth'] = token;

  config.headers['Accept-Language'] = currentLang;

  return config;
});

axiosClient.interceptors.response.use(
  response => response,
  error => {
    callGlobalError(error); 
    
    return Promise.reject(error);
  }
);

export default axiosClient;
