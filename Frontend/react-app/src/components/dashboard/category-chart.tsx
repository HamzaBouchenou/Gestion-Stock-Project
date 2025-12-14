import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  Tooltip,
} from "recharts"

import { getProducts, Product } from "@/api/productService"

/* ================= TYPES ================= */

interface CategoryStock {
  category: string
  value: number
  color: string
}

/* ================= UTILS ================= */

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"]

const getColor = (index: number) => COLORS[index % COLORS.length]

/* ================= TOOLTIP ================= */

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload: CategoryStock }>
}) {
  if (!active || !payload?.length) return null

  const item = payload[0].payload

  return (
    <div className="rounded-lg border border-border bg-background p-3 shadow-lg">
      <div className="flex items-center gap-2">
        <div
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span className="font-medium">{item.category}</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {item.value} items in stock
      </p>
    </div>
  )
}

/* ================= COMPONENT ================= */

export function CategoryChart() {
  const [data, setData] = useState<CategoryStock[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await getProducts()
        const products: Product[] = res.data

        const map = new Map<string, number>()

        products.forEach((p) => {
          const categoryName = p.category?.name || "Autres"
          const current = map.get(categoryName) || 0
          map.set(categoryName, current + (p.stockQuantity || 0))
        })

        const formatted: CategoryStock[] = Array.from(map.entries()).map(
          ([category, value], index) => ({
            category,
            value,
            color: getColor(index),
          })
        )

        setData(formatted)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">
          Stock par catégorie
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-0">
        {loading ? (
          <div className="h-[280px] flex items-center justify-center text-sm text-muted-foreground">
            Chargement...
          </div>
        ) : data.length === 0 ? (
          <div className="h-[280px] flex items-center justify-center text-sm text-muted-foreground">
            Aucune donnée disponible
          </div>
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                layout="vertical"
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  width={100}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={22}>
                  {data.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
