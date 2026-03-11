import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api/cars', // backend base url
});

export default api;
