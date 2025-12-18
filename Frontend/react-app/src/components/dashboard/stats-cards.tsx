import { useEffect, useState } from "react"
import {
  Package,
  ShoppingCart,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { getProducts } from "@/api/productService"
import { getCategories } from "@/api/categoryService"
import { getSales } from "@/api/salesService"

interface Stat {
  title: string
  value: string
  change: string
  trend: "up" | "down"
  icon: any
}

export function StatsCards() {
  const [stats, setStats] = useState<Stat[]>([])

  useEffect(() => {
    const loadStats = async () => {
      const [productsRes, categoriesRes, salesRes] = await Promise.all([
        getProducts(),
        getCategories(),
        getSales(),
      ])

      const products = productsRes.data
      const sales = salesRes.data

      const totalProducts = products.length
      const totalCategories = categoriesRes.data.length

      const totalStock = products.reduce(
        (sum: number, p: any) => sum + p.stockQuantity,
        0
      )

      const lowStock = products.filter(
        (p: any) => p.stockQuantity <= 10
      ).length

      // Calculate total sales from COMPLETED orders only
      const completedSales = sales.filter((s: any) => s.status === "COMPLETED")
      const totalSalesRevenue = completedSales.reduce(
        (sum: number, s: any) => sum + Number(s.totalPrice || 0),
        0
      )

      setStats([
        {
          title: "Total Products",
          value: totalProducts.toString(),
          change: "+",
          trend: "up",
          icon: Package,
        },
        {
          title: "Total Sales",
          value: `$${totalSalesRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          change: "Completed",
          trend: "up",
          icon: DollarSign,
        },
        {
          title: "Low Stock Items",
          value: lowStock.toString(),
          change: lowStock > 0 ? "Attention" : "OK",
          trend: lowStock > 0 ? "down" : "up",
          icon: AlertTriangle,
        },
        {
          title: "Total Stock",
          value: totalStock.toString(),
          change: "+",
          trend: "up",
          icon: TrendingUp,
        },
      ])
    }

    loadStats()
  }, [])

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card
          key={stat.title}
          className="bg-card border-border w-64 h-40"
        >
          <CardContent className="pt-5 p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                <stat.icon className="h-5 w-5 !text-chart-2" />
              </div>

              <div
                className={`flex items-center gap-1 text-sm ${
                  stat.trend === "up"
                    ? "text-primary"
                    : "text-destructive"
                }`}
              >
                {stat.trend === "up" ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}
                {stat.change}
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-2xl font-bold text-card-foreground">
                {stat.value}
              </h3>
              <p className="text-sm text-muted-foreground">
                {stat.title}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
