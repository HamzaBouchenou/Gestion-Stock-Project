import React from "react";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "@/components/sidebar"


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

  <div
    style={{ marginLeft: "var(--sidebar-width)" }}
    className="transition-all duration-300"
  >
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#111827",
          color: "#fff",
          border: "1px solid #374151",
        },
      }}
    />

    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={<DashboardPage />} />

      <Route path="/products" element={<ProductList />} />
      <Route path="/products/new" element={<ProductForm />} />
      <Route path="/products/edit/:id" element={<ProductForm />} />
      <Route path="/products/:id" element={<ProductDetails />} />

      <Route path="/categories" element={<CategoryList />} />
      <Route path="/categories/new" element={<CategoryForm />} />
      <Route path="/categories/edit/:id" element={<CategoryForm />} />
    </Routes>
  </div>
</BrowserRouter>
  );
};

export default App;

