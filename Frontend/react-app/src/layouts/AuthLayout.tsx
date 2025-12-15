import { Outlet } from "react-router-dom"

export default function AuthLayout() {
  return (
    <div className="h-screen w-screen bg-background flex items-center justify-center">
      <Outlet />
    </div>
  )
}
