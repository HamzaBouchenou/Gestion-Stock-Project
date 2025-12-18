import { useEffect, useState } from "react"
import {
  getProduct,
  increaseStock,
  decreaseStock,
  Product,
} from "../../api/productService"
import { useParams, useNavigate, Link } from "react-router-dom"
import { ArrowLeft, Plus, Minus, Loader2, Package } from "lucide-react"
import Loader from "@/components/Loader"
import toast from "react-hot-toast"
import StockToast from "@/components/StockToast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [product, setProduct] = useState<Product | null>(null)
  const [qty, setQty] = useState<number>(1)
  const [loadingAction, setLoadingAction] = useState(false)

  const loadProduct = async () => {
    if (!id) return
    const res = await getProduct(id)
    setProduct(res.data)
  }

  useEffect(() => {
    loadProduct()
  }, [id])

  if (!product) return <Loader />

  const handleIncrease = async () => {
    if (!id || qty <= 0) return

    try {
      setLoadingAction(true)
      await increaseStock(id, qty)

      toast.custom(() => (
        <StockToast
          type="add"
          qty={qty}
          product={product.name}
        />
      ))

      navigate("/products")
    } catch {
      toast.custom(() => <StockToast type="error" qty={qty} />)
    } finally {
      setLoadingAction(false)
    }
  }

  const handleDecrease = async () => {
    if (!id || qty <= 0) return

    try {
      setLoadingAction(true)
      await decreaseStock(id, qty)

      toast.custom(() => (
        <StockToast
          type="remove"
          qty={qty}
          product={product.name}
        />
      ))

      navigate("/products")
    } catch {
      toast.custom(() => <StockToast type="error" qty={qty} />)
    } finally {
      setLoadingAction(false)
    }
  }

  const stockBadgeVariant =
    product.stockQuantity === 0
      ? "destructive"
      : product.stockQuantity < 10
        ? "outline"
        : "default"

  const stockBadgeClasses =
    product.stockQuantity === 0
      ? "bg-destructive/10 text-destructive"
      : product.stockQuantity < 10
        ? "border-amber-500/40 text-amber-500 bg-amber-500/5"
        : "bg-emerald-500/10 text-emerald-500"

  return (
    <div className="min-h-screen bg-background">
      <main className="px-4 py-6 lg:p-6 max-w-6xl mx-auto space-y-6">
        {/* Header / breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/products" className="hidden sm:inline-flex">
              <Button variant="outline" size="icon" className="mr-1">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                <ArrowLeft className="h-3 w-3 sm:hidden" />
                <span className="sm:hidden" onClick={() => navigate("/products")}>
                  Back to products
                </span>
                <span className="hidden sm:inline text-muted-foreground">
                  Product details
                </span>
              </p>
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-xl bg-primary/15 flex items-center justify-center">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">{product.name}</h1>
                  <p className="text-sm text-muted-foreground">
                    General information and live stock management
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Button
            onClick={() => navigate(`/products/edit/${product.id}`)}
            size="sm"
          >
            Update
          </Button>
        </div>

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left: image and pricing */}
          <Card className="bg-card border-border lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-center">
                <div className="h-64 w-64 rounded-xl border border-border overflow-hidden bg-muted flex items-center justify-center">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Package className="h-10 w-10 text-muted-foreground" />
                  )}
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Price</span>
                  <span className="font-semibold text-foreground">{product.price} MAD</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Category</span>
                  <span className="text-foreground text-xs">
                    {product.category && "name" in product.category
                      ? product.category.name
                      : product.category?.id ?? "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">SKU</span>
                  <span className="text-foreground text-xs font-mono">
                    {product.sku || "—"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right: details and stock */}
          <div className="space-y-6 lg:col-span-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <Info label="SKU" value={product.sku || "—"} />
                  <Info label="Price" value={`${product.price} MAD`} />
                  <Info
                    label="Stock"
                    value={
                      <Badge
                        variant={stockBadgeVariant as any}
                        className={`px-3 py-1 text-xs border-0 ${stockBadgeClasses}`}
                      >
                        {product.stockQuantity} units
                      </Badge>
                    }
                  />
                  <Info
                    label="Category"
                    value={
                      product.category && "name" in product.category
                        ? product.category.name
                        : product.category?.id ?? "—"
                    }
                  />
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Description
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {product.description || "No description provided for this product."}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Stock management */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">
                  Stock management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-muted-foreground">
                  Adjust stock levels directly from here. Positive changes will increase stock,
                  negative changes will decrease it.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Input
                    type="number"
                    min={1}
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="w-32"
                  />

                  <Button
                    variant="outline"
                    className="gap-2 bg-emerald-500/5 border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10"
                    disabled={loadingAction}
                    onClick={handleIncrease}
                  >
                    {loadingAction ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                    Add stock
                  </Button>

                  <Button
                    variant="outline"
                    className="gap-2 bg-destructive/5 border-destructive/30 text-destructive hover:bg-destructive/10"
                    disabled={loadingAction}
                    onClick={handleDecrease}
                  >
                    {loadingAction ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Minus className="h-4 w-4" />
                    )}
                    Decrease stock
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

function Info({ label, value }: { label: string; value: any }) {
  return (
    <div className="rounded-lg border border-border/60 bg-muted/40 p-3">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="text-sm text-foreground">{value}</p>
    </div>
  )
}
