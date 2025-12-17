import api from "./api"; // 🔥 axios instance with interceptor
import { AxiosResponse } from "axios";

// Base endpoint (relative, no localhost here)
const API = "/products";

// =======================
// Product API calls
// =======================

// Get all products
export const getProducts = (): Promise<AxiosResponse<Product[]>> =>
  api.get(API);

// Get one product by id
export const getProduct = (id: number | string): Promise<AxiosResponse<Product>> =>
  api.get(`${API}/${id}`);

// Create a new product
export const createProduct = (data: Product): Promise<AxiosResponse<Product>> =>
  api.post(API, data);

// Update a product
export const updateProduct = (
  id: number | string,
  data: Product
): Promise<AxiosResponse<Product>> =>
  api.put(`${API}/${id}`, data);

// Delete a product
export const deleteProduct = (id: number): Promise<AxiosResponse<void>> =>
  api.delete(`${API}/${id}`);

// Increase product stock
export const increaseStock = (
  id: number | string,
  qty: number
): Promise<AxiosResponse<Product>> =>
  api.post(`${API}/${id}/increase`, { quantity: qty });

// Decrease product stock
export const decreaseStock = (
  id: number | string,
  qty: number
): Promise<AxiosResponse<Product>> =>
  api.post(`${API}/${id}/decrease`, { quantity: qty });

// Get products with low stock
export const getLowStock = (): Promise<AxiosResponse<Product[]>> =>
  api.get(`${API}/low-stock`);

// Search products by keyword
export const searchProducts = (
  keyword: string
): Promise<AxiosResponse<Product[]>> =>
  api.get(`${API}/search`, {
    params: { keyword },
  });

// =======================
// Types
// =======================

export interface Category {
  id: string | number;
  name?: string;
  description?: string;
}

export interface Product {
  id: number;
  name: string;
  sku: string;
  description?: string;
  price: number;
  stockQuantity: number;
  imageUrl?: string;
  category?: Category;
}
