import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./assets/components/Navbar";

import ProductList from "./assets/pages/products/ProductList";
import ProductForm from "./assets/pages/products/ProductForm";
import ProductDetails from "./assets/pages/products/ProductDetails";

import CategoryList from "./assets/pages/categories/CategoryList";
import CategoryForm from "./assets/pages/categories/CategoryForm";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
function App() {

}

      <Routes>
        {/* HOME REDIRECT */}
        <Route path="/" element={<Navigate to="/products" />} />

        {/* PRODUCTS */}
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/new" element={<ProductForm />} />
        <Route path="/products/edit/:id" element={<ProductForm />} />
        <Route path="/products/:id" element={<ProductDetails />} />

        {/* CATEGORIES */}
        <Route path="/categories" element={<CategoryList />} />
        <Route path="/categories/new" element={<CategoryForm />} />
        <Route path="/categories/edit/:id" element={<CategoryForm />} />
      </Routes>
    </BrowserRouter>
  );
}
