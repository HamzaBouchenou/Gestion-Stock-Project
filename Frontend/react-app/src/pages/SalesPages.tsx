"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { Sheet, SheetContent } from "@/components/ui/sheet"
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
import { Search, Plus, ChevronRight, DollarSign, Users, TrendingUp, ShoppingCart, Check, X } from "lucide-react"

// Sample sales orders data
const initialSalesOrders = [
  {
    id: "SO-2001",
    customer: "Acme Corporation",
    date: "2024-01-15",
    items: 8,
    total: "$4,280.00",
    status: "Pending",
    deliveryDate: "2024-01-22",
  },
  {
    id: "SO-2002",
    customer: "TechStart Inc",
    date: "2024-01-14",
    items: 5,
    total: "$2,190.00",
    status: "Approved",
    deliveryDate: "2024-01-20",
  },
  {
    id: "SO-2003",
    customer: "Global Trade Ltd",
    date: "2024-01-13",
    items: 15,
    total: "$8,750.00",
    status: "Shipped",
    deliveryDate: "2024-01-19",
  },
  {
    id: "SO-2004",
    customer: "Local Retail Shop",
    date: "2024-01-12",
    items: 3,
    total: "$890.00",
    status: "Approved",
    deliveryDate: "2024-01-18",
  },
  {
    id: "SO-2005",
    customer: "Enterprise Solutions",
    date: "2024-01-11",
    items: 20,
    total: "$15,400.00",
    status: "Delivered",
    deliveryDate: "2024-01-17",
  },
  {
    id: "SO-2006",
    customer: "City Mart",
    date: "2024-01-10",
    items: 7,
    total: "$3,240.00",
    status: "Cancelled",
    deliveryDate: "2024-01-16",
  },
  {
    id: "SO-2007",
    customer: "FastShop Online",
    date: "2024-01-09",
    items: 12,
    total: "$6,890.00",
    status: "Pending",
    deliveryDate: "2024-01-15",
  },
]

// Summary statistics
const summaryStats = [
  {
    title: "Total Sales",
    value: "$248,670",
    subtitle: "This month",
    icon: DollarSign,
  },
  {
    title: "Pending Orders",
    value: "18",
    subtitle: "Awaiting approval",
    icon: ShoppingCart,
  },
  {
    title: "Active Customers",
    value: "127",
    subtitle: "Registered",
    icon: Users,
  },
  {
    title: "Growth Rate",
    value: "+24.5%",
    subtitle: "vs last month",
    icon: TrendingUp,
  },
]

export default function SalesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [salesOrders, setSalesOrders] = useState(initialSalesOrders)

  const filteredSales = salesOrders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleApprove = (orderId: string) => {
    setSalesOrders((orders) => orders.map((order) => (order.id === orderId ? { ...order, status: "Approved" } : order)))
  }

  const handleCancel = (orderId: string) => {
    setSalesOrders((orders) =>
      orders.map((order) => (order.id === orderId ? { ...order, status: "Cancelled" } : order)),
    )
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return <Badge className="!bg-chart-3/20 !text-chart-3 border-0">{status}</Badge>
      case "Approved":
        return <Badge className="!bg-chart-2/20 !text-chart-2 border-0">{status}</Badge>
      case "Shipped":
        return <Badge className="bg-primary/20 text-primary border-0">{status}</Badge>
      case "Delivered":
        return <Badge className="bg-primary/20 text-primary border-0">{status}</Badge>
      case "Cancelled":
        return <Badge className="!bg-destructive/20 !text-destructive border-0">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
      </div>
      {/* Main Content */}
        <main className="p-4 lg:p-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Sales Orders</h1>
              <p className="text-muted-foreground text-sm mt-1">Manage and track sales to customers</p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  New Sales Order
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Create Sales Order</DialogTitle>
                  <DialogDescription>Add a new sales order for a customer</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="customer">Customer</Label>
                    <Select>
                      <SelectTrigger id="customer">
                        <SelectValue placeholder="Select customer" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="acme">Acme Corporation</SelectItem>
                        <SelectItem value="techstart">TechStart Inc</SelectItem>
                        <SelectItem value="global-trade">Global Trade Ltd</SelectItem>
                        <SelectItem value="local-retail">Local Retail Shop</SelectItem>
                        <SelectItem value="enterprise">Enterprise Solutions</SelectItem>
                        <SelectItem value="city-mart">City Mart</SelectItem>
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
                  <Button onClick={() => setDialogOpen(false)}>Create Sales Order</Button>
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

          {/* Sales Orders Table */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-base font-medium">Recent Sales Orders</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by SO # or customer..."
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
                      <TableHead className="text-muted-foreground">SO Number</TableHead>
                      <TableHead className="text-muted-foreground">Customer</TableHead>
                      <TableHead className="text-muted-foreground hidden md:table-cell">Order Date</TableHead>
                      <TableHead className="text-muted-foreground hidden lg:table-cell">Delivery Date</TableHead>
                      <TableHead className="text-muted-foreground">Items</TableHead>
                      <TableHead className="text-muted-foreground">Total</TableHead>
                      <TableHead className="text-muted-foreground">Status</TableHead>
                      <TableHead className="text-muted-foreground w-10"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSales.map((order) => (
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
                        <TableCell>{order.customer}</TableCell>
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
