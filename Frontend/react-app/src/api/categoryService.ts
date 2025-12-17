import api from "./api"; // 🔥 your axios instance with interceptor
import { AxiosResponse } from "axios";

// Define the Category type
export interface Category {
  id?: number;       // optional for create
  name: string;
  description: string;
}

// Base endpoint
const API = "/categories";

// Get all categories
export const getCategories = (): Promise<AxiosResponse<Category[]>> =>
  api.get(API);

// Get one category by id
export const getCategory = (id: number | string): Promise<AxiosResponse<Category>> =>
  api.get(`${API}/${id}`);

// Create a new category
export const createCategory = (data: Category): Promise<AxiosResponse<Category>> =>
  api.post(API, data);

// Update a category
export const updateCategory = (
  id: number | string,
  data: Category
): Promise<AxiosResponse<Category>> =>
  api.put(`${API}/${id}`, data);

// Delete a category
export const deleteCategory = (id: number | string): Promise<AxiosResponse<void>> =>
  api.delete(`${API}/${id}`);

