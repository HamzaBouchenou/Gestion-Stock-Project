import { AuthForm } from "@/components/auth-form"
import { Navigate } from "react-router-dom";

export default function LoginPage() {
  const token = localStorage.getItem("token");

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }
  return <AuthForm />
}
