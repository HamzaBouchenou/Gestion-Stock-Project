"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from "recharts"

const data = [
  { category: "Electronics", value: 842, color: "#3b82f6" },
  { category: "Clothing", value: 654, color: "#10b981" },
  { category: "Home", value: 521, color: "#f59e0b" },
  { category: "Sports", value: 432, color: "#8b5cf6" },
  { category: "Books", value: 398, color: "#ec4899" },
]

function CustomTooltip({
  active,
  payload,
}: { active?: boolean; payload?: Array<{ payload: { category: string; value: number; color: string } }> }) {
  if (!active || !payload?.length) return null

  const item = payload[0].payload

  return (
    <div className="rounded-lg border border-border bg-background p-3 shadow-lg">
      <div className="flex items-center gap-2">
        <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
        <span className="font-medium">{item.category}</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{item.value.toLocaleString()} items</p>
    </div>
  )
}

export function CategoryChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Stock by Category</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="category"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
                width={80}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
