import { useEffect, useState, ChangeEvent, FormEvent } from "react"
import { createProduct, getProduct, updateProduct } from "../../api/productService"
import type { Product as ApiProduct } from "../../api/productService"
import { getCategories } from "../../api/categoryService"
import type { Category as ApiCategory } from "../../api/categoryService"
import { useNavigate, useParams, Link } from "react-router-dom"
import { ArrowLeft, Loader2, Save, Package } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function ProductForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [categories, setCategories] = useState<ApiCategory[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const [product, setProduct] = useState<ApiProduct>({
    name: "",
    sku: "",
    description: "",
    price: 0,
    stockQuantity: 0,
    imageUrl: "",
    category: { id: 0 } as any,
  } as ApiProduct)

  const normalizeProduct = (p: ApiProduct): ApiProduct => ({
    ...p,
    sku: p.sku ?? "",
    description: p.description ?? "",
    price: p.price ?? 0,
    stockQuantity: p.stockQuantity ?? 0,
    imageUrl: p.imageUrl ?? "",
    category: p.category ?? ({ id: 0 } as any),
  })

  useEffect(() => {
    setLoading(true)
    Promise.all([
      getCategories().then((res) => setCategories(res.data)),
      id ? getProduct(id).then((res) => setProduct(normalizeProduct(res.data))) : Promise.resolve(),
    ]).finally(() => setLoading(false))
  }, [id])

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target
    setProduct((prev) => {
      const base = prev as any
      if (name === "price" || name === "stockQuantity") {
        return { ...base, [name]: Number(value) } as ApiProduct
      }
      if (name === "category") {
        return { ...base, category: { id: Number(value) } } as ApiProduct
      }
      return { ...base, [name]: value } as ApiProduct
    })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!product.name || product.price <= 0 || !product.category?.id) return

    try {
      setSaving(true)
      if (id) await updateProduct(id, product)
      else await createProduct(product)
      navigate("/products")
    } finally {
      setSaving(false)
    }
  }

  const isEdit = Boolean(id)

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="px-4 py-6 lg:p-6 max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-primary/15 flex items-center justify-center">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {isEdit ? "Edit Product" : "New Product"}
              </h1>
              <p className="text-sm text-muted-foreground">
                {isEdit
                  ? "Update product information and stock details."
                  : "Create a new product and define its stock and pricing."}
              </p>
            </div>
          </div>

          <Link to="/products" className="hidden sm:inline-flex">
            <Button variant="outline" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
        </div>

        {/* Form Card */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base">Product details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic info */}
              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground">Basic information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={product.name}
                      onChange={handleChange}
                      placeholder="Product name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      name="sku"
                      value={product.sku}
                      onChange={handleChange}
                      placeholder="Internal reference"
                    />
                  </div>
                </div>
              </section>

              {/* Price & stock */}
              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground">Price & stock</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">
                      Price (MAD) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      min={0}
                      value={product.price}
                      onChange={handleChange}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stockQuantity">Stock quantity</Label>
                    <Input
                      id="stockQuantity"
                      name="stockQuantity"
                      type="number"
                      min={0}
                      value={product.stockQuantity}
                      onChange={handleChange}
                      placeholder="0"
                    />
                  </div>
                </div>
              </section>

              {/* Details */}
              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground">Details</h3>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      name="description"
                      value={product.description}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Describe the product"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="imageUrl">Image URL</Label>
                    <Input
                      id="imageUrl"
                      name="imageUrl"
                      value={product.imageUrl}
                      onChange={handleChange}
                      placeholder="https://..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">
                      Category <span className="text-destructive">*</span>
                    </Label>
                    <select
                      id="category"
                      name="category"
                      value={product.category?.id || 0}
                      onChange={handleChange}
                      className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground"
                    >
                      <option value={0}>Select a category</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </section>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/products")}
                  disabled={saving}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={saving} className="gap-2">
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Save
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Mobile back */}
        <div className="sm:hidden">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 px-0"
            onClick={() => navigate("/products")}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to products
          </Button>
        </div>
      </main>
    </div>
  )
}
