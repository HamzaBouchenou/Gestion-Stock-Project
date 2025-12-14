"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Search, ChevronRight } from "lucide-react"

import { getProducts, Product } from "@/api/productService"

/* ================= HELPERS ================= */

const getStatus = (stock: number) => {
  if (stock === 0) return "Out of Stock"
  if (stock <= 10) return "Low Stock"
  return "In Stock"
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "In Stock":
      return (
        <Badge className="!bg-chart-2/20 !text-chart-2 border-0">
          {status}
        </Badge>
      )
    case "Low Stock":
      return (
        <Badge className="!bg-chart-3/20 !text-chart-3 border-0">
          {status}
        </Badge>
      )
    case "Out of Stock":
      return (
        <Badge className="!bg-destructive/20 !text-destructive border-0">
          {status}
        </Badge>
      )
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

/* ================= COMPONENT ================= */

export function InventoryTable() {
  const [products, setProducts] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await getProducts()
        setProducts(res.data)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base font-medium">
            Inventory Overview
          </CardTitle>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              className="w-full sm:w-64 bg-secondary border-0 pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {loading ? (
          <div className="p-6 text-center text-sm text-muted-foreground">
            Loading products...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Category
                  </TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Price
                  </TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredProducts.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="text-center text-sm text-muted-foreground py-6"
                    >
                      No products found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredProducts.map((product) => {
                    const status = getStatus(product.stockQuantity)

                    return (
                      <TableRow key={product.id} className="border-border">
                        <TableCell className="font-medium">
                          {product.name}
                        </TableCell>
                        <TableCell className="text-muted-foreground font-mono text-sm">
                          {product.sku}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {product.category?.name || "-"}
                        </TableCell>
                        <TableCell>{product.stockQuantity}</TableCell>
                        <TableCell>{getStatusBadge(status)}</TableCell>
                        <TableCell className="hidden sm:table-cell">
                          ${product.price}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
