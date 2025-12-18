import api from "./api"

export interface UserProfile {
  id: number
  username: string
  email: string
  role: "ADMIN" | "MANAGER"
  status: string
  createdAt: string
}

export interface UpdateProfileRequest {
  username?: string
  newPassword?: string
}

export const getCurrentUser = () => api.get<UserProfile>("/users/me")

export const updateCurrentUser = (data: UpdateProfileRequest) =>
  api.put<UserProfile>("/users/me", data)


