import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

const recentOrders = [
  { id: "#ORD-1234", customer: "Acme Corp", items: 5, total: "$1,234.00", status: "Processing", time: "2h ago" },
  { id: "#ORD-1233", customer: "TechStart Inc", items: 3, total: "$567.00", status: "Shipped", time: "4h ago" },
  { id: "#ORD-1232", customer: "Global Trade", items: 8, total: "$2,890.00", status: "Delivered", time: "6h ago" },
  { id: "#ORD-1231", customer: "Local Shop", items: 2, total: "$189.00", status: "Processing", time: "8h ago" },
]

export function RecentOrders() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Processing":
        return <Badge   className="!bg-chart-2/20 !text-chart-2 border-0">{status}</Badge>
      case "Shipped":
        return <Badge  className="!bg-chart-3/20 !text-chart-3 border-0">{status}</Badge>
      case "Delivered":
        return <Badge variant="default" className="!bg-destructive/20 !text-destructive border-0">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">Recent Orders</CardTitle>
          <Button variant="link" className="text-primary p-0 h-auto">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {recentOrders.map((order) => (
          <div key={order.id} className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{order.id}</span>
                {getStatusBadge(order.status)}
              </div>
              <span className="text-xs text-muted-foreground">
                {order.customer} • {order.items} items
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-sm font-semibold">{order.total}</span>
                <p className="text-xs text-muted-foreground">{order.time}</p>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
