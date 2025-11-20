/* eslint-disable no-useless-catch */
import { AxiosInstance } from "../config/axios";

export const Login = async (body) => {
  try {
    const response = await AxiosInstance.post("/api/auth/login", body);
    return response;
  } catch (error) {
    throw error;
  }
};
