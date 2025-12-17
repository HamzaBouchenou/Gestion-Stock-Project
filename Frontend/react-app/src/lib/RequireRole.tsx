import { Navigate } from "react-router-dom"
import { JSX } from "react";

export default function RequireRole({
  role,
  children,
}: {
  role: "ADMIN" | "MANAGER"
  children: JSX.Element
}) {
  const userRole = localStorage.getItem("role")

  if (userRole !== role) {
    return <Navigate to="/dashboard" replace />
  }
  
  return children
}
