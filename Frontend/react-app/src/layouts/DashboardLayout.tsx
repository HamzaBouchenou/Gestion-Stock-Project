import { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/sidebar";

export default function DashboardLayout() {
  return (
    <div
    style={{ marginLeft: "var(--sidebar-width)" }}
    className="transition-all duration-300"
    >
      <Sidebar />
      <div >
        <Outlet />
      </div>
    </div>
  );
}

