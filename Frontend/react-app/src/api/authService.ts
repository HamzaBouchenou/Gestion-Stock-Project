import api from "./api";

export const login = async (data: {
  usernameOrEmail: string;
  password: string;
}) => {
  const res = await api.post("/auth/login", data);
  return res.data;
};
export const register = async (data: {
  username: string;
  email: string;
  password: string;
}) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};

export const forgotPassword = async (data: { email: string; newPassword: string }) => {
  const res = await api.post("/auth/forgot-password", data);
  return res.data;
};

export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};
export const getUserRole = () => {
  return localStorage.getItem("role")
}

export const isAdmin = () => getUserRole() === "ADMIN"
export const isManager = () => getUserRole() === "MANAGER"
