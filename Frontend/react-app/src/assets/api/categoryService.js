import axios from "axios";

const API = "http://localhost:8080/categories";

export const getCategories = () => axios.get(API);
export const getCategory = (id) => axios.get(`${API}/${id}`);
export const createCategory = (data) => axios.post(API, data);
export const updateCategory = (id, data) => axios.put(`${API}/${id}`, data);
export const deleteCategory = (id) => axios.delete(`${API}/${id}`);
