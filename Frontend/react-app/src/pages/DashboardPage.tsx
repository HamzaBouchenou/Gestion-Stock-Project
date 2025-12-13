
import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/dashboard/header"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { InventoryChart } from "@/components/dashboard/inventory-chart"
import { CategoryChart } from "@/components/dashboard/category-chart"
import { InventoryTable } from "@/components/dashboard/inventory-table"
import { LowStockAlerts } from "@/components/dashboard/low-stock-alerts"
import { RecentOrders } from "@/components/dashboard/recent-orders"
import { Sheet, SheetContent } from "@/components/ui/sheet"

export default function DashboardPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}

      {/* Mobile Sidebar */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="p-0 w-64">
          <Sidebar />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="lg:pl-64">
        <Header onMenuClick={() => setMobileMenuOpen(true)} />

        <main className="p-4 lg:p-6 space-y-6">
          {/* Page Title */}
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-1">Overview of your inventory management system</p>
          </div>

          {/* Stats Cards */}
          <StatsCards />

          {/* Charts Row */}
          <div className="grid gap-6 lg:grid-cols-2">
            <InventoryChart />
            <CategoryChart />
          </div>

          {/* Table and Sidebar */}
          <div className="grid gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <InventoryTable />
            </div>
            <div className="space-y-6">
              <LowStockAlerts />
              <RecentOrders />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
