"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { getSales, Sale } from "@/api/salesService"

interface OrderItem {
  id: string
  customer: string
  items: number
  total: string
  status: "PENDING" | "COMPLETED" | "CANCELLED"
  time: string
}

function formatCurrency(value: number) {
  return `${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MAD`
}

function timeAgo(dateString: string) {
  const date = new Date(dateString)
  const diffMs = Date.now() - date.getTime()
  const diffMinutes = Math.floor(diffMs / 60000)
  if (diffMinutes < 60) return `${diffMinutes}m ago`
  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays}d ago`
}

export function RecentOrders() {
  const [orders, setOrders] = useState<OrderItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getSales()
        const sales: Sale[] = res.data

        const sorted = [...sales].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )

        const mapped: OrderItem[] = sorted.slice(0, 5).map((s) => {
          const customer =
            s.client?.name ||
            s.supplier?.name ||
            s.user?.username ||
            "Unknown"

          return {
            id: `#TRX-${s.id}`,
            customer,
            items: s.totalProducts || 0,
            total: formatCurrency(Number(s.totalPrice || 0)),
            status: s.status,
            time: timeAgo(s.createdAt),
          }
        })

        setOrders(mapped)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const getStatusBadge = (status: OrderItem["status"]) => {
    switch (status) {
      case "PENDING":
        return <Badge className="!bg-chart-2/20 !text-chart-2 border-0">Pending</Badge>
      case "COMPLETED":
        return <Badge className="!bg-chart-3/20 !text-chart-3 border-0">Completed</Badge>
      case "CANCELLED":
        return (
          <Badge variant="default" className="!bg-destructive/20 !text-destructive border-0">
            Cancelled
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">Recent Transactions</CardTitle>
          <Button variant="link" className="text-primary p-0 h-auto">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {loading ? (
          <div className="text-center text-sm text-muted-foreground py-4">
            Loading recent transactions...
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center text-sm text-muted-foreground py-4">
            No recent transactions.
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"
            >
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
          ))
        )}
      </CardContent>
    </Card>
  )
}