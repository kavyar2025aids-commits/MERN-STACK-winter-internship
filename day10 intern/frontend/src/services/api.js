import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true, // CRITICAL: Allows sending HttpOnly cookies to backend
});

export default api;