"use client"

import type React from "react"

import { useState, useEffect } from "react"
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
import { Search, Plus, ChevronRight, Calendar, Truck, Package, Check, X, Loader2, AlertCircle } from "lucide-react"
import { getPurchases, createPurchase, updateTransaction, Purchase } from "@/api/purchaseService"
import { getSuppliers, Supplier } from "@/api/supplierService"
import { getProducts, Product } from "@/api/productService"
import toast from "react-hot-toast"

// Summary statistics interface
interface SummaryStat {
  title: string
  value: string
  subtitle: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

export default function PurchasesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("ALL")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [updating, setUpdating] = useState<number | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    productId: "",
    supplierId: "",
    quantity: "",
    unitPrice: "",
    description: "",
  })

  // Load data on mount
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      console.log("Loading purchases data...")
      const [purchasesRes, suppliersRes, productsRes] = await Promise.all([
        getPurchases(),
        getSuppliers(),
        getProducts(),
      ])
      console.log("Purchases loaded:", purchasesRes.data)
      console.log("Suppliers loaded:", suppliersRes.data)
      console.log("Products loaded:", productsRes.data)
      setPurchases(purchasesRes.data)
      setSuppliers(suppliersRes.data)
      setProducts(productsRes.data)
    } catch (error: any) {
      console.error("Error loading data:", error)
      console.error("Error response:", error.response)
      console.error("Error message:", error.message)
      const errorMsg = error.response?.data?.message || error.message || "Failed to load data"
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  // Filter purchases based on search term and status
  const filteredPurchases = purchases.filter((purchase) => {
    const matchesSearch =
      purchase.id.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      purchase.supplier?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      purchase.product?.name.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === "ALL" || purchase.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  // Calculate statistics
  const calculateStats = (): SummaryStat[] => {
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    // Filter purchases from current month
    const thisMonthPurchases = purchases.filter((p) => {
      const purchaseDate = new Date(p.createdAt)
      return purchaseDate.getMonth() === currentMonth && purchaseDate.getFullYear() === currentYear
    })

    const completedPurchases = purchases.filter((p) => p.status === "COMPLETED")
    const totalPurchases = completedPurchases.length
    const pendingOrders = purchases.filter((p) => p.status === "PENDING").length
    const activeSuppliers = new Set(completedPurchases.map((p) => p.supplier?.id).filter(Boolean)).size
    // Total spent only from COMPLETED purchases this month
    const completedThisMonth = thisMonthPurchases.filter((p) => p.status === "COMPLETED")
    const totalSpent = completedThisMonth.reduce((sum, p) => sum + Number(p.totalPrice || 0), 0)

    return [
      {
        title: "Total Purchases",
        value: totalPurchases.toString(),
        subtitle: "Completed orders",
        icon: Package,
      },
      {
        title: "Pending Orders",
        value: pendingOrders.toString(),
        subtitle: "Awaiting approval",
        icon: Package,
      },
      {
        title: "Active Suppliers",
        value: activeSuppliers.toString(),
        subtitle: "With purchases",
        icon: Truck,
      },
      {
        title: "Total Spent",
        value: `$${totalSpent.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        subtitle: "This month",
        icon: Calendar,
      },
    ]
  }

  const summaryStats = calculateStats()

  // Handle purchase creation
  const handleCreatePurchase = async () => {
    if (!formData.productId || !formData.supplierId || !formData.quantity || !formData.unitPrice) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      setSubmitting(true)
      await createPurchase({
        productId: Number(formData.productId),
        relatedEntityId: Number(formData.supplierId),
        quantity: Number(formData.quantity),
        unitPrice: Number(formData.unitPrice),
        description: formData.description || undefined,
      })
      toast.success("Purchase order created successfully")
      setDialogOpen(false)
      setFormData({
        productId: "",
        supplierId: "",
        quantity: "",
        unitPrice: "",
        description: "",
      })
      loadData()
    } catch (error: any) {
      console.error("Error creating purchase:", error)
      toast.error(error.response?.data?.message || "Failed to create purchase order")
    } finally {
      setSubmitting(false)
    }
  }

  // Handle approve (change status to COMPLETED)
  const handleApprove = async (purchaseId: number) => {
    try {
      setUpdating(purchaseId)
      const purchase = purchases.find((p) => p.id === purchaseId)
      if (!purchase) return

      await updateTransaction(purchaseId, {
        status: "COMPLETED",
        totalProducts: purchase.totalProducts,
        totalPrice: purchase.totalPrice,
        type: purchase.type,
        description: purchase.description,
      })
      toast.success("Purchase order approved")
      loadData()
    } catch (error: any) {
      console.error("Error approving purchase:", error)
      toast.error(error.response?.data?.message || "Failed to approve purchase order")
    } finally {
      setUpdating(null)
    }
  }

  // Handle cancel (change status to CANCELLED)
  const handleCancel = async (purchaseId: number) => {
    try {
      setUpdating(purchaseId)
      const purchase = purchases.find((p) => p.id === purchaseId)
      if (!purchase) return

      await updateTransaction(purchaseId, {
        status: "CANCELLED",
        totalProducts: purchase.totalProducts,
        totalPrice: purchase.totalPrice,
        type: purchase.type,
        description: purchase.description,
      })
      toast.success("Purchase order cancelled")
      loadData()
    } catch (error: any) {
      console.error("Error cancelling purchase:", error)
      toast.error(error.response?.data?.message || "Failed to cancel purchase order")
    } finally {
      setUpdating(null)
    }
  }

  // Get status badge with proper styling
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return <Badge className="!bg-chart-3/20 !text-chart-3 border-0">Pending</Badge>
      case "COMPLETED":
        return <Badge className="!bg-chart-2/20 !text-chart-2 border-0">Completed</Badge>
      case "CANCELLED":
        return <Badge className="!bg-destructive/20 !text-destructive border-0">Cancelled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  // Format date
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    } catch {
      return dateString
    }
  }

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  // Get selected product to show price
  const selectedProduct = products.find((p) => p.id === Number(formData.productId))

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading purchases...</p>
        </div>
      </div>
    )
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
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create Purchase Order</DialogTitle>
                <DialogDescription>Add a new purchase order from a supplier</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="supplier">
                    Supplier <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.supplierId}
                    onValueChange={(value) => setFormData({ ...formData, supplierId: value })}
                  >
                    <SelectTrigger id="supplier">
                      <SelectValue placeholder="Select supplier" />
                    </SelectTrigger>
                    <SelectContent>
                      {suppliers.map((supplier) => (
                        <SelectItem key={supplier.id} value={supplier.id.toString()}>
                          {supplier.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="product">
                    Product <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.productId}
                    onValueChange={(value) => setFormData({ ...formData, productId: value })}
                  >
                    <SelectTrigger id="product">
                      <SelectValue placeholder="Select product" />
                    </SelectTrigger>
                    <SelectContent>
                      {products.map((product) => (
                        <SelectItem key={product.id} value={product.id.toString()}>
                          {product.name} {product.sku && `(${product.sku})`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="quantity">
                      Quantity <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="quantity"
                      type="number"
                      placeholder="0"
                      min="1"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="unitPrice">
                      Unit Price ($) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="unitPrice"
                      type="number"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      value={formData.unitPrice}
                      onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                    />
                  </div>
                </div>
                {selectedProduct && (
                  <div className="p-3 bg-secondary rounded-md">
                    <p className="text-sm text-muted-foreground">
                      Current product price: <span className="font-medium">{formatCurrency(selectedProduct.price)}</span>
                    </p>
                    {formData.quantity && formData.unitPrice && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Total:{" "}
                        <span className="font-medium">
                          {formatCurrency(Number(formData.quantity) * Number(formData.unitPrice))}
                        </span>
                      </p>
                    )}
                  </div>
                )}
                <div className="grid gap-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Add any additional notes..."
                    className="resize-none"
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={submitting}>
                  Cancel
                </Button>
                <Button onClick={handleCreatePurchase} disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Purchase Order"
                  )}
                </Button>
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
              <CardTitle className="text-base font-medium">
                Purchase Orders ({filteredPurchases.length})
              </CardTitle>
              <div className="flex flex-col sm:flex-row gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-[160px] bg-secondary border-0">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Orders</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="COMPLETED">Completed</SelectItem>
                    <SelectItem value="CANCELLED">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by ID, supplier, or product..."
                    className="w-full sm:w-80 bg-secondary border-0 pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {filteredPurchases.length === 0 ? (
              <div className="p-12 text-center">
                <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  {searchTerm ? "No purchases found matching your search" : "No purchase orders yet"}
                </p>
                {!searchTerm && (
                  <Button className="mt-4" onClick={() => setDialogOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create First Purchase Order
                  </Button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-muted-foreground w-24">Actions</TableHead>
                      <TableHead className="text-muted-foreground">ID</TableHead>
                      <TableHead className="text-muted-foreground">Product</TableHead>
                      <TableHead className="text-muted-foreground">Supplier</TableHead>
                      <TableHead className="text-muted-foreground hidden md:table-cell">Date</TableHead>
                      <TableHead className="text-muted-foreground">Quantity</TableHead>
                      <TableHead className="text-muted-foreground">Total</TableHead>
                      <TableHead className="text-muted-foreground">Status</TableHead>
                      <TableHead className="text-muted-foreground w-10"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPurchases.map((purchase) => (
                      <TableRow key={purchase.id} className="border-border">
                        <TableCell>
                          {purchase.status === "PENDING" ? (
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                                onClick={() => handleApprove(purchase.id)}
                                title="Approve"
                                disabled={updating === purchase.id}
                              >
                                {updating === purchase.id ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <Check className="h-4 w-4" />
                                )}
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                onClick={() => handleCancel(purchase.id)}
                                title="Cancel"
                                disabled={updating === purchase.id}
                              >
                                {updating === purchase.id ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <X className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                          ) : (
                            <span className="text-muted-foreground text-xs">-</span>
                          )}
                        </TableCell>
                        <TableCell className="font-medium font-mono text-sm">#{purchase.id}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{purchase.product?.name || "N/A"}</p>
                            {purchase.product?.sku && (
                              <p className="text-xs text-muted-foreground">{purchase.product.sku}</p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{purchase.supplier?.name || "N/A"}</TableCell>
                        <TableCell className="text-muted-foreground hidden md:table-cell">
                          {formatDate(purchase.createdAt)}
                        </TableCell>
                        <TableCell>{purchase.totalProducts || 0}</TableCell>
                        <TableCell className="font-medium">
                          {purchase.totalPrice ? formatCurrency(Number(purchase.totalPrice)) : "$0.00"}
                        </TableCell>
                        <TableCell>{getStatusBadge(purchase.status)}</TableCell>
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
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
