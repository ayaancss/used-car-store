import axios from 'axios';

const api = axios.create({
  baseURL: 'https://used-car-store-backend.onrender.com', // backend base url
});

export default api;
