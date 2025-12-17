import api from "./api";
import { AxiosResponse } from "axios";

// Base endpoint
const API = "/sales";

// =======================
// Sales API calls
// =======================

// Get all sales
export const getSales = (): Promise<AxiosResponse<Sale[]>> => api.get(API);

// Create a new sale
export const createSale = (data: CreateSaleRequest): Promise<AxiosResponse<Sale>> =>
  api.post(`${API}/create`, data);

// =======================
// Transaction API calls (for updating status)
// =======================

// Update transaction status
export const updateTransaction = (
  id: number | string,
  data: UpdateTransactionRequest
): Promise<AxiosResponse<Sale>> => api.put(`/transactions/${id}`, data);

// Get transaction by ID
export const getTransactionById = (id: number | string): Promise<AxiosResponse<Sale>> =>
  api.get(`/transactions/${id}`);

// =======================
// Types
// =======================

export interface Sale {
  id: number;
  totalProducts: number;
  totalPrice: number;
  type: "PURCHASE" | "SALE" | "RETURN_TO_SUPPLIER";
  status: "PENDING" | "COMPLETED" | "CANCELLED";
  description?: string;
  createdAt: string;
  updateAt?: string;
  product?: {
    id: number;
    name: string;
    sku?: string;
    description?: string;
    price: number;
    stockQuantity: number;
    imageUrl?: string;
    category?: {
      id: number;
      name: string;
      description?: string;
    };
  };
  user?: {
    id: number;
    username: string;
    email: string;
    role: string;
    status?: string;
  };
  supplier?: {
    id: number;
    name: string;
    contactInfo?: string;
    adress?: string;
  };
  client?: {
    id: number;
    name: string;
    contact?: string;
    email?: string;
  };
}

export interface CreateSaleRequest {
  productId: number;
  relatedEntityId: number; // clientId
  quantity: number;
  unitPrice: number;
  description?: string;
}

export interface UpdateTransactionRequest {
  id?: number;
  totalProducts?: number;
  totalPrice?: number;
  type?: "PURCHASE" | "SALE" | "RETURN_TO_SUPPLIER";
  status?: "PENDING" | "COMPLETED" | "CANCELLED";
  description?: string;
  productId?: number;
  userId?: number;
  supplierId?: number;
  clientId?: number;
}

