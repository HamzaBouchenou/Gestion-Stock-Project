import { useState, useEffect } from "react"
import { Link,  useLocation,useNavigate } from "react-router-dom"
import { clearAuth } from "@/api/authService"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  TrendingUp,
  Users,
  Truck,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  User,
  LogOut,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", to: "/dashboard" },
  { icon: Package, label: "Produits", to: "/products" },
  { icon: Tags, label: "Catégories", to: "/categories" },
  { icon: ShoppingCart, label: "Achats", to: "/purchases" },
  { icon: TrendingUp, label: "Ventes", to: "/sales" },
  { icon: Users, label: "Clients", to: "/clients" },
  { icon: Truck, label: "Fournisseurs", to: "/suppliers" },
  { icon: BarChart3, label: "Analytics", to: "/analytics" },
]




export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const logout = () => {
    clearAuth();
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sidebar-width",
      collapsed ? "4rem" : "16rem"
    )
  }, [collapsed])

  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-screen bg-[#0b0f14] border-r border-gray-800 transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      <div className="flex h-full flex-col">
        {/* LOGO */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-gray-800">
          {!collapsed && (
            <span className="text-lg font-bold text-white">
              InvenTrack
            </span>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-400 hover:text-white"
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>
        </div>

        {/* NAV */}
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navItems.map((item) => {
            const active = location.pathname.startsWith(item.to)

            return (
              <Link
                key={item.label}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition
                  ${
                    active
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* USER */}
<div className="p-4 border-t border-gray-800">
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <button
        className={cn(
          "flex items-center gap-3 w-full rounded-lg p-2 -m-2 hover:bg-gray-800 transition-colors",
          collapsed && "justify-center"
        )}
      >
        <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold shrink-0">
          H
        </div>

        {!collapsed && (
          <div className="text-left">
            <p className="text-sm text-white">Hamza</p>
            <p className="text-xs text-gray-400">Admin</p>
          </div>
        )}
      </button>
    </DropdownMenuTrigger>

    <DropdownMenuContent
      align="start"
      side="top"
      className="w-56 mb-2 bg-gray-900 border border-gray-800 text-white"
    >

      <DropdownMenuItem className="cursor-pointer focus:bg-gray-800">
        <User className="mr-2 h-4 w-4" />
        <span>Profile</span>
      </DropdownMenuItem>

      <DropdownMenuSeparator className="bg-gray-800" />

      <DropdownMenuItem  onClick={logout} className="cursor-pointer text-red-500 focus:text-red-500 focus:bg-gray-800">
        <LogOut className="mr-2 h-4 w-4" />
        <span>Logout</span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</div>

      </div>
    </aside>
  )
}
