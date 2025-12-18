import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  getProducts,
  deleteProduct,
  searchProducts,
  Product,
} from "../../api/productService"
import { getCategories, Category } from "../../api/categoryService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Eye,
  Pencil,
  Trash2,
  AlertTriangle,
  Search,
  Filter,
  Package,
  Boxes,
} from "lucide-react"

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([])
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [keyword, setKeyword] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<number | "all">("all")

  // DELETE MODAL STATE
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)
  const [deleting, setDeleting] = useState(false)

  /** LOAD */
  const loadProducts = async () => {
    const res = await getProducts()
    setProducts(res.data)
    setAllProducts(res.data)
  }

  useEffect(() => {
    loadProducts()
    getCategories().then((res) => setCategories(res.data))
  }, [])

  /** AUTO SEARCH */
  useEffect(() => {
    const runSearch = async () => {
      let result = allProducts

      if (keyword.trim()) {
        const res = await searchProducts(keyword)
        result = res.data
      }

      if (selectedCategory !== "all") {
        result = result.filter((p) => p.category?.id === selectedCategory)
      }

      setProducts(result)
    }

    runSearch()
  }, [keyword, selectedCategory, allProducts])

  /** DELETE */
  const confirmDelete = async () => {
    if (!productToDelete) return

    try {
      setDeleting(true)
      await deleteProduct(productToDelete.id)
      setProductToDelete(null)
      loadProducts()
    } finally {
      setDeleting(false)
    }
  }

  const totalProducts = allProducts.length
  const lowStockCount = allProducts.filter((p) => p.stockQuantity <= 10).length

  return (
    <div className="min-h-screen bg-background">
      <main className="p-4 lg:p-6 space-y-6">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border border-border">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="relative z-10 p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-14 w-14 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Package className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">Product Management</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                      Browse, filter, and manage your inventory products
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-background/50 backdrop-blur border-border/50">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                      <Boxes className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Total Products</div>
                      <div className="text-xl font-semibold text-foreground">{totalProducts}</div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-background/50 backdrop-blur border-border/50">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-amber-500/10 flex items-center justify-center">
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Low Stock (&le; 10)</div>
                      <div className="text-xl font-semibold text-foreground">{lowStockCount}</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search products by name, category, or keyword..."
              className="h-12 bg-card border-border pl-12 text-base"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(e.target.value === "all" ? "all" : Number(e.target.value))
                }
                className="h-12 bg-card border border-border rounded-lg pl-10 pr-4 text-sm text-foreground min-w-[180px]"
              >
                <option value="all">All categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <Link to="/products/new">
              <Button className="h-12 px-6">
                + New Product
              </Button>
            </Link>
          </div>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <Card className="bg-card border-border">
            <CardContent className="flex flex-col items-center justify-center py-12 gap-3">
              <Package className="h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground text-sm">
                No products found. Adjust your filters or add your first product.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {products.map((p) => {
              const lowStock = p.stockQuantity <= 10

              return (
                <Card
                  key={p.id}
                  className="bg-card border-border hover:border-primary/50 transition-colors overflow-hidden"
                >
                  {p.imageUrl && (
                    <div className="h-40 w-full overflow-hidden">
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-base font-semibold">{p.name}</CardTitle>
                        <p className="text-xs text-muted-foreground mt-1">
                          {p.category?.name || "Uncategorized"}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-xs font-mono">
                        {p.price} MAD
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Stock</span>
                      {lowStock ? (
                        <span className="flex items-center gap-1 text-amber-500">
                          <AlertTriangle className="h-3 w-3" />
                          Low ({p.stockQuantity})
                        </span>
                      ) : (
                        <span className="text-emerald-500">In stock ({p.stockQuantity})</span>
                      )}
                    </div>

                    <div className="flex justify-end gap-2 pt-3 border-t border-border">
                      <Link to={`/products/${p.id}`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Link to={`/products/edit/${p.id}`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => setProductToDelete(p)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Delete Modal */}
        {productToDelete && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
            <Card className="w-full max-w-md border-border">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <CardTitle>Delete product</CardTitle>
                  <p className="text-xs text-muted-foreground mt-1">
                    This action cannot be undone.
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-foreground">{productToDelete.name}</span>?
                </p>
                <div className="flex justify-end gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setProductToDelete(null)}
                    disabled={deleting}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={confirmDelete}
                    disabled={deleting}
                  >
                    {deleting ? "Deleting..." : "Delete"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
