import { useState, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { clearAuth, getUserRole } from "@/api/authService"
import { cn } from "@/lib/utils"
import { jwtDecode } from "jwt-decode"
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
  UserCheck,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", to: "/dashboard", roles: ["ADMIN", "MANAGER"] },
  { icon: Package, label: "Products", to: "/products",roles: ["ADMIN", "MANAGER"] },
  { icon: Tags, label: "Categories", to: "/categories",roles: ["ADMIN", "MANAGER"] },
  { icon: ShoppingCart, label: "Purchases", to: "/purchases" ,roles: ["ADMIN", "MANAGER"] },
  { icon: TrendingUp, label: "Sales", to: "/sales" ,roles: ["ADMIN", "MANAGER"] },
  { icon: Users, label: "Clients", to: "/clients" ,roles: ["ADMIN"] },
  { icon: Truck, label: "Suppliers", to: "/suppliers", roles: ["ADMIN"]},
  { icon: UserCheck, label: "Managers", to: "/managers" , roles: ["ADMIN"]},
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const role = getUserRole()
  const username = localStorage.getItem("username") || "";
  const userrole = localStorage.getItem("role") || "";



  const logout = () => {
    clearAuth()
    navigate("/login", { replace: true })
  }

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sidebar-width",
      collapsed ? "4rem" : "16rem"
    )
  }, [collapsed])

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen border-r transition-all duration-300",
        collapsed ? "w-16" : "w-64",
        "bg-sidebar border-sidebar text-sidebar-foreground"
      )}
    >
      <div className="flex h-full flex-col">
        {/* LOGO */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
          {!collapsed && (
            <span className="text-lg font-bold text-sidebar-foreground">
              InvenTrack
            </span>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* NAV */}
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navItems
          .filter(item => item.roles.includes(role!))
          .map((item) => {
            const active = location.pathname.startsWith(item.to)
            return (
              <Link
                key={item.label}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-sidebar-foreground hover:bg-secondary hover:text-secondary-foreground"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* USER */}
        <div className="p-4 border-t border-sidebar-border">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "flex items-center gap-3 w-full rounded-lg p-2 -m-2 hover:bg-secondary transition-colors",
                  collapsed && "justify-center"
                )}
              >
                <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold shrink-0">
                  {username[0]?.toUpperCase()}
                </div>

                {!collapsed && (
                  <div className="text-left">
                    <p className="text-sm text-foreground">{username}</p>
                    <p className="text-xs text-muted-foreground">{userrole}</p>
                  </div>
                )}
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="start"
              side="top"
              className="w-56 mb-2 bg-card border border-border text-card-foreground"
            >
              <DropdownMenuItem
                className="cursor-pointer focus:bg-secondary"
                onClick={() => navigate("/profile")}
              >
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-border" />

              <DropdownMenuItem
                onClick={logout}
                className="cursor-pointer text-destructive focus:text-destructive focus:bg-secondary"
              >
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
