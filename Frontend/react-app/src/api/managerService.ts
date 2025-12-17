import api from "./api"

export type UserStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface UserDTO {
  id: number | string;
  username: string;
  email: string;
  role: "ADMIN" | "MANAGER";
  status: UserStatus;
}

export const getManagersByStatus = async (status: UserStatus): Promise<UserDTO[]> => {
  const res = await api.get(`/users/managers?status=${status}`);
  return res.data;
};


export const approveManager = async (id: number | string): Promise<UserDTO> => {
  const res = await api.put<UserDTO>(`/users/managers/${id}/approve`)
  return res.data
}

export const rejectManager = async (id: number | string): Promise<UserDTO> => {
  const res = await api.put<UserDTO>(`/users/managers/${id}/reject`)
  return res.data
}
