import { Toaster } from "react-hot-toast";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "./layouts/AuthLayout";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "@/pages/DashboardPage";
import ProductList from "@/pages/products/ProductList";
import ProductForm from "@/pages/products/ProductForm";
import ProductDetails from "@/pages/products/ProductDetails";
import CategoryList from "@/pages/categories/CategoryList";
import CategoryForm from "@/pages/categories/CategoryForm";
import RequireAuth from "./lib/RequireAuth";
import DashboardLayout from "./layouts/DashboardLayout";
import PurchasesPage from "./pages/PurchasesPage";
import SalesPage from "./pages/SalesPages";
import ManagersPage from "./pages/ManagersPage";
import RequireRole from "./lib/RequireRole";
import ClientsPage from "./pages/ClientsPage";
import SuppliersPage from "./pages/SuppliersPage";
import ProfilePage from "./pages/ProfilePage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";

const App = () => {
  return (
    <BrowserRouter>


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
        {/* Public routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Protected routes with layout */}
        <Route
          element={
            <RequireAuth>
              <DashboardLayout />
            </RequireAuth>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/new" element={<ProductForm />} />
          <Route path="/products/edit/:id" element={<ProductForm />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/categories" element={<CategoryList />} />
          <Route path="/categories/new" element={<CategoryForm />} />
          <Route path="/categories/edit/:id" element={<CategoryForm />} />
          <Route path="/purchases" element={<PurchasesPage />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/clients" element={<RequireRole role="ADMIN"><ClientsPage /></RequireRole>} />
          <Route path="/suppliers" element={<RequireRole role="ADMIN"><SuppliersPage /></RequireRole>} />
          <Route path="/managers" element={<RequireRole role="ADMIN"><ManagersPage /></RequireRole>} />
          <Route path="/profile" element={<ProfilePage />} />

        </Route>
      </Routes>
</BrowserRouter>
  );
};

export default App;


