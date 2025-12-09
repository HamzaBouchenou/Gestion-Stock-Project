import axios from "axios";

const API = "http://localhost:8080/products";

export const getProducts = () => axios.get(API);
export const getProduct = (id) => axios.get(`${API}/${id}`);
export const createProduct = (data) => axios.post(API, data);
export const updateProduct = (id, data) => axios.put(`${API}/${id}`, data);
export const deleteProduct = (id) => axios.delete(`${API}/${id}`);

export const increaseStock = (id, qty) =>
  axios.post(`${API}/${id}/increase`, { quantity: qty });

export const decreaseStock = (id, qty) =>
  axios.post(`${API}/${id}/decrease`, { quantity: qty });

export const getLowStock = () => axios.get(`${API}/low-stock`);
export const searchProducts = (keyword) =>
  axios.get(`${API}/search?keyword=${keyword}`);
