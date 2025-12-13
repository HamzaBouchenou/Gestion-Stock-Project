"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, ChevronRight } from "lucide-react"

const products = [
  {
    id: "PRD001",
    name: "Wireless Headphones",
    sku: "WH-100",
    category: "Electronics",
    stock: 234,
    status: "In Stock",
    price: "$89.99",
  },
  {
    id: "PRD002",
    name: "Running Shoes",
    sku: "RS-200",
    category: "Sports",
    stock: 12,
    status: "Low Stock",
    price: "$129.99",
  },
  {
    id: "PRD003",
    name: "Cotton T-Shirt",
    sku: "CT-300",
    category: "Clothing",
    stock: 567,
    status: "In Stock",
    price: "$24.99",
  },
  {
    id: "PRD004",
    name: "Smart Watch",
    sku: "SW-400",
    category: "Electronics",
    stock: 0,
    status: "Out of Stock",
    price: "$299.99",
  },
  {
    id: "PRD005",
    name: "Yoga Mat",
    sku: "YM-500",
    category: "Sports",
    stock: 189,
    status: "In Stock",
    price: "$45.99",
  },
  { id: "PRD006", name: "Desk Lamp", sku: "DL-600", category: "Home", stock: 8, status: "Low Stock", price: "$34.99" },
]

export function InventoryTable() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "In Stock":
        return <Badge className="!bg-chart-2/20 !text-chart-2 border-0">{status}</Badge>
      case "Low Stock":
        return <Badge className="!bg-chart-3/20 !text-chart-3 border-0">{status}</Badge>
      case "Out of Stock":
        return <Badge className="!bg-destructive/20 !text-destructive border-0">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base font-medium">Inventory Overview</CardTitle>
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
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground">Product</TableHead>
                <TableHead className="text-muted-foreground">SKU</TableHead>
                <TableHead className="text-muted-foreground hidden md:table-cell">Category</TableHead>
                <TableHead className="text-muted-foreground">Stock</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground hidden sm:table-cell">Price</TableHead>
                <TableHead className="text-muted-foreground w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id} className="border-border">
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell className="text-muted-foreground font-mono text-sm">{product.sku}</TableCell>
                  <TableCell className="text-muted-foreground hidden md:table-cell">{product.category}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>{getStatusBadge(product.status)}</TableCell>
                  <TableCell className="hidden sm:table-cell">{product.price}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
