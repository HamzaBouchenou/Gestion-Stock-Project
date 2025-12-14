"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, ChevronRight } from "lucide-react"

import { getProducts, Product } from "@/api/productService"

const LOW_STOCK_THRESHOLD = 10 // ⭐ تقدر تبدلها من بعد

export function LowStockAlerts() {
  const [items, setItems] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadLowStock = async () => {
      try {
        const res = await getProducts()

        const lowStockProducts = res.data.filter(
          (p: Product) => p.stockQuantity <= LOW_STOCK_THRESHOLD
        )

        setItems(lowStockProducts)
      } finally {
        setLoading(false)
      }
    }

    loadLowStock()
  }, [])

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-chart-3" />
            <CardTitle className="text-base font-medium">
              Low Stock Alerts
            </CardTitle>
          </div>

          <Badge
            variant="secondary"
            className="bg-chart-3/20 text-chart-3 border-0"
          >
            {items.length} items
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {loading ? (
          <div className="text-center text-sm text-muted-foreground py-6">
            Loading alerts...
          </div>
        ) : items.length === 0 ? (
          <div className="text-center text-sm text-muted-foreground py-6">
            No low stock alerts 🎉
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-medium text-sm">{item.name}</span>
                <span className="text-xs text-muted-foreground font-mono">
                  {item.sku}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-chart-3">
                  {item.stockQuantity}
                </span>

                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}

        <Button variant="outline" className="w-full mt-2 bg-transparent">
          View All Alerts
        </Button>
      </CardContent>
    </Card>
  )
}
