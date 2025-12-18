import api from "./api";
import { AxiosResponse } from "axios";

// Base endpoint
const API = "/suppliers";

// =======================
// Supplier API calls
// =======================

// Get all suppliers
export const getSuppliers = (): Promise<AxiosResponse<Supplier[]>> =>
  api.get(API);

// Get one supplier by id
export const getSupplier = (
  id: number | string
): Promise<AxiosResponse<Supplier>> => api.get(`${API}/${id}`);

// Create supplier
export const createSupplier = (
  data: CreateSupplierRequest
): Promise<AxiosResponse<Supplier>> => api.post(API, data);

// Update supplier
export const updateSupplier = (
  id: number | string,
  data: CreateSupplierRequest
): Promise<AxiosResponse<Supplier>> => api.put(`${API}/${id}`, data);

// Delete supplier
export const deleteSupplier = (
  id: number | string
): Promise<AxiosResponse<void>> => api.delete(`${API}/${id}`);

// =======================
// Types
// =======================

export interface Supplier {
  id: number;
  name: string;
  contactInfo?: string;
  adress?: string;
}

export interface CreateSupplierRequest {
  name: string;
  contactInfo?: string;
  adress?: string;
}

