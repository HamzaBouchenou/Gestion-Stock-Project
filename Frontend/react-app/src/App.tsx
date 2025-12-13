import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import {Sidebar} from "@/components/sidebar";

import ProductList from "@/pages/products/ProductList";
import ProductForm from "@/pages/products/ProductForm";
import ProductDetails from "@/pages/products/ProductDetails";

import CategoryList from "@/pages/categories/CategoryList";
import CategoryForm from "@/pages/categories/CategoryForm";
import DashboardPage from "./pages/DashboardPage";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Sidebar />

      <Routes>
        {/* HOME REDIRECT */}
        <Route path="/" element={<Navigate to="/dashboard" />} />
        {/* DASHBOARD */}
        <Route path="/dashboard" element={<DashboardPage />} />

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
};

export default App;

