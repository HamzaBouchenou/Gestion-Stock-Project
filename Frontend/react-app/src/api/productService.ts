import axios, { AxiosResponse } from "axios";

// Define the Product type

const API = "http://localhost:8080/products";

// Get all products
export const getProducts = (): Promise<AxiosResponse<Product[]>> => axios.get(API);

// Get one product by id
export const getProduct = (id: number | string): Promise<AxiosResponse<Product>> =>
  axios.get(`${API}/${id}`);

// Create a new product
export const createProduct = (data: Product): Promise<AxiosResponse<Product>> =>
  axios.post(API, data);

// Update a product
export const updateProduct = (id: number | string, data: Product): Promise<AxiosResponse<Product>> =>
  axios.put(`${API}/${id}`, data);

// Delete a product
export const deleteProduct = (id: number): Promise<AxiosResponse<void>> =>
  axios.delete(`${API}/${id}`);

// Increase product stock
export const increaseStock = (id: number | string, qty: number): Promise<AxiosResponse<Product>> =>
  axios.post(`${API}/${id}/increase`, { quantity: qty });

// Decrease product stock
export const decreaseStock = (id: number | string, qty: number): Promise<AxiosResponse<Product>> =>
  axios.post(`${API}/${id}/decrease`, { quantity: qty });

// Get products with low stock
export const getLowStock = (): Promise<AxiosResponse<Product[]>> => axios.get(`${API}/low-stock`);

// Search products by keyword
export const searchProducts = (keyword: string): Promise<AxiosResponse<Product[]>> =>
  axios.get(`${API}/search?keyword=${encodeURIComponent(keyword)}`);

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
  category?: Category ;
}
