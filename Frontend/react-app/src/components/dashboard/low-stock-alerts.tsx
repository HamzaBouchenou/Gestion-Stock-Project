import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, ChevronRight } from "lucide-react"

const lowStockItems = [
  { id: 1, name: "Running Shoes", sku: "RS-200", stock: 12, reorderLevel: 50 },
  { id: 2, name: "Desk Lamp", sku: "DL-600", stock: 8, reorderLevel: 25 },
  { id: 3, name: "Bluetooth Speaker", sku: "BS-150", stock: 5, reorderLevel: 30 },
  { id: 4, name: "Phone Case", sku: "PC-800", stock: 15, reorderLevel: 40 },
]

export function LowStockAlerts() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-chart-3" />
            <CardTitle className="text-base font-medium">Low Stock Alerts</CardTitle>
          </div>
          <Badge variant="secondary" className="bg-chart-3/20 text-chart-3 border-0">
            {lowStockItems.length} items
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {lowStockItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
            <div className="flex flex-col gap-0.5">
              <span className="font-medium text-sm">{item.name}</span>
              <span className="text-xs text-muted-foreground font-mono">{item.sku}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-sm font-semibold text-chart-3">{item.stock}</span>
                <span className="text-xs text-muted-foreground"> / {item.reorderLevel}</span>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
        <Button variant="outline" className="w-full mt-2 bg-transparent">
          View All Alerts
        </Button>
      </CardContent>
    </Card>
  )
}
