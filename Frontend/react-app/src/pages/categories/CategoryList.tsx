import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getCategories, deleteCategory } from "../../api/categoryService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Folder, Trash2, Pencil, AlertTriangle, FolderTree } from "lucide-react"

interface Category {
  id?: number | string
  name: string
  description: string
}

export default function CategoryList() {
  const [categories, setCategories] = useState<Category[]>([])
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null)
  const [loading, setLoading] = useState(false)

  const load = async () => {
    const res = await getCategories()
    setCategories(res.data)
  }

  useEffect(() => {
    load()
  }, [])

  const confirmDelete = async () => {
    if (!deleteTarget?.id) return
    try {
      setLoading(true)
      await deleteCategory(deleteTarget.id)
      setDeleteTarget(null)
      load()
    } finally {
      setLoading(false)
    }
  }

  const totalCategories = categories.length

  return (
    <div className="min-h-screen bg-background">
      <main className="p-4 lg:p-6 space-y-6">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border border-border">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="relative z-10 p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-14 w-14 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Folder className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">Category Management</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                      Organize your products into clear, meaningful categories
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <Card className="bg-background/50 backdrop-blur border-border/50">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                      <FolderTree className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Total Categories</div>
                      <div className="text-xl font-semibold text-foreground">{totalCategories}</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Header actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Categories overview
            </Badge>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              Manage names and descriptions used across your inventory
            </span>
          </div>

          <Link to="/categories/new">
            <Button className="h-10 px-5 text-sm">+ New Category</Button>
          </Link>
        </div>

        {/* Table */}
        <Card className="bg-card border-border overflow-hidden">
          <CardHeader className="border-b border-border/60">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Categories list
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b border-border/60">
                <tr className="text-left text-muted-foreground">
                  <th className="px-4 py-3 font-normal">Name</th>
                  <th className="px-4 py-3 font-normal">Description</th>
                  <th className="px-4 py-3 font-normal text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {categories.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-6 text-center text-muted-foreground"
                    >
                      No categories found.
                    </td>
                  </tr>
                )}

                {categories.map((c) => (
                  <tr
                    key={c.id}
                    className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-foreground">{c.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {c.description || "—"}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link to={`/categories/edit/${c.id}`}>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-amber-500 hover:text-amber-500"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </Link>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => setDeleteTarget(c)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Delete confirmation */}
        {deleteTarget && (
          <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <Card className="w-full max-w-md border-border">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <CardTitle>Delete category</CardTitle>
                  <p className="text-xs text-muted-foreground mt-1">
                    This action cannot be undone.
                  </p>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Are you sure you want to delete the category{" "}
                  <span className="font-medium text-foreground">{deleteTarget.name}</span>?
                </p>

                <div className="flex justify-end gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setDeleteTarget(null)}
                    disabled={loading}
                  >
                    Cancel
                  </Button>

                  <Button
                    variant="destructive"
                    disabled={loading}
                    onClick={confirmDelete}
                  >
                    {loading ? "Deleting..." : "Delete"}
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
