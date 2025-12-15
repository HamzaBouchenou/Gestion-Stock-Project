import api from "./api";

export const login = async (data: {
  usernameOrEmail: string;
  password: string;
}) => {
  const res = await api.post("/auth/login", data);
  return res.data;
};
export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};
