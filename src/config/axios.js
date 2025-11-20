import axios from "axios";

const AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_DEV,
});

AxiosInstance.interceptors.request.use(
  async (request) => {
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

AxiosInstance.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export { AxiosInstance };
