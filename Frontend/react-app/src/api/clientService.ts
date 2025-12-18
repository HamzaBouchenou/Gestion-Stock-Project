import api from "./api";
import { AxiosResponse } from "axios";

// Base endpoint
const API = "/clients";

// =======================
// Client API calls
// =======================

// Get all clients
export const getClients = (): Promise<AxiosResponse<Client[]>> => api.get(API);

// Get one client by id
export const getClient = (id: number | string): Promise<AxiosResponse<Client>> =>
  api.get(`${API}/${id}`);

// Create client
export const createClient = (data: CreateClientRequest): Promise<AxiosResponse<Client>> =>
  api.post(API, data);

// Update client
export const updateClient = (
  id: number | string,
  data: CreateClientRequest
): Promise<AxiosResponse<Client>> => api.put(`${API}/${id}`, data);

// Delete client
export const deleteClient = (id: number | string): Promise<AxiosResponse<void>> =>
  api.delete(`${API}/${id}`);

// =======================
// Types
// =======================

export interface Client {
  id: number;
  name: string;
  contact?: string;
  email?: string;
}

export interface CreateClientRequest {
  name: string;
  contact?: string;
  email?: string;
}

