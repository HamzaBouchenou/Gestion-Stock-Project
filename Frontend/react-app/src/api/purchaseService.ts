import api from "./api";
import { AxiosResponse } from "axios";

// Base endpoint
const API = "/purchases";

// =======================
// Purchase API calls
// =======================

// Get all purchases
export const getPurchases = (): Promise<AxiosResponse<Purchase[]>> =>
  api.get(API);

// Create a new purchase
export const createPurchase = (
  data: CreatePurchaseRequest
): Promise<AxiosResponse<Purchase>> => api.post(`${API}/create`, data);

// =======================
// Transaction API calls (for updating status)
// =======================

// Update transaction status
export const updateTransaction = (
  id: number | string,
  data: UpdateTransactionRequest
): Promise<AxiosResponse<Purchase>> => api.put(`/transactions/${id}`, data);

// Get transaction by ID
export const getTransactionById = (
  id: number | string
): Promise<AxiosResponse<Purchase>> => api.get(`/transactions/${id}`);

// =======================
// Types
// =======================

export interface Purchase {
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
    contactInfo?: string;
    adress?: string;
  };
}

export interface CreatePurchaseRequest {
  productId: number;
  relatedEntityId: number; // supplierId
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

