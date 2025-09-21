import type { IUser } from "../models/IUser";
import http from "./http";

export const registerUser = async (data: IUser) => {
  const response = await http.post("/user/register", data);
  return response.data;
};

export const loginUser = async (data: IUser) => {
  const response = await http.post("/user/login", data);
  return response.data;
};
