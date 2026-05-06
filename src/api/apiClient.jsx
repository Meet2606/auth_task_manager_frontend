import axios from 'axios';
import { BASE_URL, API_KEY, VITE_APP_UNAUTHORIZED, VITE_APP_ERROR, VITE_APP_DUPLICATE_VALUE, VITE_APP_NOT_FOUND } from '../app.config';

const axiosClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'api-key': API_KEY,
        'accept-language': 'en',
        'Content-Type': 'application/json',
    },
});

axiosClient.interceptors.request.use((request) => {
    const token = sessionStorage.getItem('Atoken');
    if (token) request.headers['token'] = token;
    return request;
});

axiosClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const status = error.response?.status;
        if (status == VITE_APP_UNAUTHORIZED) {
            // Token expired or invalid — redirect to login
            sessionStorage.clear();
            window.location.href = '/login';
        } else if ([VITE_APP_ERROR, VITE_APP_DUPLICATE_VALUE, VITE_APP_NOT_FOUND].includes(String(status))) {
            return error.response.data;
        }
        return Promise.reject(error);
    }
);

export { axiosClient };
