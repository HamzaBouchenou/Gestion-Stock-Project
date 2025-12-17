"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, ChevronRight, Calendar, Truck, Package, Check, X } from "lucide-react"

// Sample purchase orders data
const initialPurchaseOrders = [
  {
    id: "PO-1001",
    supplier: "Tech Supplies Inc",
    date: "2024-01-15",
    items: 12,
    total: "$5,240.00",
    status: "Pending",
    deliveryDate: "2024-01-25",
  },
  {
    id: "PO-1002",
    supplier: "Global Electronics",
    date: "2024-01-14",
    items: 8,
    total: "$3,890.00",
    status: "Approved",
    deliveryDate: "2024-01-22",
  },
  {
    id: "PO-1003",
    supplier: "Fashion Wholesale Co",
    date: "2024-01-12",
    items: 25,
    total: "$12,450.00",
    status: "Received",
    deliveryDate: "2024-01-20",
  },
  {
    id: "PO-1004",
    supplier: "Sports Gear Ltd",
    date: "2024-01-10",
    items: 15,
    total: "$6,780.00",
    status: "Approved",
    deliveryDate: "2024-01-18",
  },
  {
    id: "PO-1005",
    supplier: "Home Essentials",
    date: "2024-01-08",
    items: 10,
    total: "$2,340.00",
    status: "Cancelled",
    deliveryDate: "2024-01-16",
  },
  {
    id: "PO-1006",
    supplier: "Tech Supplies Inc",
    date: "2024-01-05",
    items: 18,
    total: "$8,920.00",
    status: "Received",
    deliveryDate: "2024-01-14",
  },
]

// Summary statistics
const summaryStats = [
  {
    title: "Total Purchases",
    value: "142",
    subtitle: "This month",
    icon: Package,
  },
  {
    title: "Pending Orders",
    value: "23",
    subtitle: "Awaiting approval",
    icon: Package,
  },
  {
    title: "Active Suppliers",
    value: "45",
    subtitle: "Registered",
    icon: Truck,
  },
  {
    title: "Total Spent",
    value: "$124,890",
    subtitle: "This month",
    icon: Calendar,
  },
]

function PackageIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
      <path d="M16 1H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2Z" />
      <path d="M18 21H6V10h12v11Z" />
    </svg>
  )
}

export default function PurchasesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [purchaseOrders, setPurchaseOrders] = useState(initialPurchaseOrders)

  const filteredPurchases = purchaseOrders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.supplier.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleApprove = (orderId: string) => {
    setPurchaseOrders((orders) =>
      orders.map((order) => (order.id === orderId ? { ...order, status: "Approved" } : order)),
    )
  }

  const handleCancel = (orderId: string) => {
    setPurchaseOrders((orders) =>
      orders.map((order) => (order.id === orderId ? { ...order, status: "Cancelled" } : order)),
    )
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return <Badge className="!bg-chart-3/20 !text-chart-3 border-0">{status}</Badge>
      case "Approved":
        return <Badge className="!bg-chart-2/20 !text-chart-2 border-0">{status}</Badge>
      case "Received":
        return <Badge className="bg-primary/20 text-primary border-0">{status}</Badge>
      case "Cancelled":
        return <Badge className="!bg-destructive/20 !text-destructive border-0">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-background">
        <main className="p-4 lg:p-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Purchase Orders</h1>
              <p className="text-muted-foreground text-sm mt-1">Manage and track purchases from suppliers</p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  New Purchase Order
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Create Purchase Order</DialogTitle>
                  <DialogDescription>Add a new purchase order from a supplier</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="supplier">Supplier</Label>
                    <Select>
                      <SelectTrigger id="supplier">
                        <SelectValue placeholder="Select supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tech-supplies">Tech Supplies Inc</SelectItem>
                        <SelectItem value="global-electronics">Global Electronics</SelectItem>
                        <SelectItem value="fashion-wholesale">Fashion Wholesale Co</SelectItem>
                        <SelectItem value="sports-gear">Sports Gear Ltd</SelectItem>
                        <SelectItem value="home-essentials">Home Essentials</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="order-date">Order Date</Label>
                      <Input id="order-date" type="date" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="delivery-date">Expected Delivery</Label>
                      <Input id="delivery-date" type="date" />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="items">Number of Items</Label>
                    <Input id="items" type="number" placeholder="0" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="total">Total Amount</Label>
                    <Input id="total" type="number" placeholder="$0.00" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea id="notes" placeholder="Add any additional notes..." className="resize-none" rows={3} />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setDialogOpen(false)}>Create Purchase Order</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Summary Stats */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {summaryStats.map((stat) => (
              <Card key={stat.title} className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                      <stat.icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-2xl font-bold text-card-foreground">{stat.value}</h3>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Purchase Orders Table */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-base font-medium">Recent Purchase Orders</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by PO # or supplier..."
                    className="w-full sm:w-80 bg-secondary border-0 pl-10"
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
                      <TableHead className="text-muted-foreground w-24">Actions</TableHead>
                      <TableHead className="text-muted-foreground">PO Number</TableHead>
                      <TableHead className="text-muted-foreground">Supplier</TableHead>
                      <TableHead className="text-muted-foreground hidden md:table-cell">Order Date</TableHead>
                      <TableHead className="text-muted-foreground hidden lg:table-cell">Delivery Date</TableHead>
                      <TableHead className="text-muted-foreground">Items</TableHead>
                      <TableHead className="text-muted-foreground">Total</TableHead>
                      <TableHead className="text-muted-foreground">Status</TableHead>
                      <TableHead className="text-muted-foreground w-10"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPurchases.map((order) => (
                      <TableRow key={order.id} className="border-border">
                        <TableCell>
                          {order.status === "Pending" ? (
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                                onClick={() => handleApprove(order.id)}
                                title="Approve"
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                onClick={() => handleCancel(order.id)}
                                title="Cancel"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          ) : (
                            <span className="text-muted-foreground text-xs">-</span>
                          )}
                        </TableCell>
                        <TableCell className="font-medium font-mono text-sm">{order.id}</TableCell>
                        <TableCell>{order.supplier}</TableCell>
                        <TableCell className="text-muted-foreground hidden md:table-cell">{order.date}</TableCell>
                        <TableCell className="text-muted-foreground hidden lg:table-cell">
                          {order.deliveryDate}
                        </TableCell>
                        <TableCell>{order.items}</TableCell>
                        <TableCell className="font-medium">{order.total}</TableCell>
                        <TableCell>{getStatusBadge(order.status)}</TableCell>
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
        </main>
      </div>
  )
}
