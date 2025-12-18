"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import { getSales, Sale } from "@/api/salesService"
import { getPurchases, Purchase } from "@/api/purchaseService"

interface ChartPoint {
  month: string
  inbound: number
  outbound: number
}

const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function getMonthLabel(dateString: string) {
  const date = new Date(dateString)
  const monthIndex = date.getMonth()
  return monthLabels[monthIndex]
}

function CustomTooltip({
  active,
  payload,
  label,
}: { active?: boolean; payload?: Array<{ value: number; dataKey: string }>; label?: string }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-lg border border-border bg-background p-3 shadow-lg">
      <p className="mb-2 font-medium">{label}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2 text-sm">
          <div
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.dataKey === "inbound" ? "#3b82f6" : "#10b981" }}
          />
          <span className="text-muted-foreground capitalize">{entry.dataKey}:</span>
          <span className="font-medium">{entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

export function InventoryChart() {
  const [data, setData] = useState<ChartPoint[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [salesRes, purchasesRes] = await Promise.all([getSales(), getPurchases()])
        const sales: Sale[] = salesRes.data
        const purchases: Purchase[] = purchasesRes.data

        const map = new Map<string, { inbound: number; outbound: number }>()

        sales.forEach((s) => {
          if (!s.createdAt) return
          const month = getMonthLabel(s.createdAt)
          const entry = map.get(month) || { inbound: 0, outbound: 0 }
          if (s.type === "SALE" && s.status === "COMPLETED") {
            entry.outbound += s.totalProducts || 0
          } else if (s.type === "RETURN_TO_SUPPLIER" && s.status === "COMPLETED") {
            entry.outbound += s.totalProducts || 0
          }
          map.set(month, entry)
        })

        purchases.forEach((p) => {
          if (!p.createdAt) return
          const month = getMonthLabel(p.createdAt)
          const entry = map.get(month) || { inbound: 0, outbound: 0 }
          if (p.type === "PURCHASE" && p.status === "COMPLETED") {
            entry.inbound += p.totalProducts || 0
          }
          map.set(month, entry)
        })

        const chartData: ChartPoint[] = monthLabels.map((label) => ({
          month: label,
          inbound: map.get(label)?.inbound ?? 0,
          outbound: map.get(label)?.outbound ?? 0,
        }))

        setData(chartData)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">Stock Movement</CardTitle>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#3b82f6" }} />
              <span className="text-muted-foreground">Inbound</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#10b981" }} />
              <span className="text-muted-foreground">Outbound</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {loading ? (
          <div className="h-[280px] flex items-center justify-center text-sm text-muted-foreground">
            Loading stock movement...
          </div>
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="inboundGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="outboundGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="inbound" stroke="#3b82f6" strokeWidth={2} fill="url(#inboundGradient)" />
                <Area type="monotone" dataKey="outbound" stroke="#10b981" strokeWidth={2} fill="url(#outboundGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
