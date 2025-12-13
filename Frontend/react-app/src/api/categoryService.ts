import axios, { AxiosResponse } from "axios";

// Define the Category type
export interface Category {
  id?: number;       // optional for create
  name: string;
  description: string;
  // add other fields if your backend has more
}

const API = "http://localhost:8080/categories";

// Get all categories
export const getCategories = (): Promise<AxiosResponse<Category[]>> => axios.get(API);

// Get one category by id
export const getCategory = (id: number | string): Promise<AxiosResponse<Category>> =>
  axios.get(`${API}/${id}`);

// Create a new category
export const createCategory = (data: Category): Promise<AxiosResponse<Category>> =>
  axios.post(API, data);

// Update a category
export const updateCategory = (id: number | string, data: Category): Promise<AxiosResponse<Category>> =>
  axios.put(`${API}/${id}`, data);

// Delete a category
export const deleteCategory = (id: number | string): Promise<AxiosResponse<void>> =>
  axios.delete(`${API}/${id}`);
