import { useEffect, useState, FormEvent } from "react"
import {
  createCategory,
  getCategory,
  updateCategory,
  Category,
} from "../../api/categoryService"
import { useNavigate, useParams, Link } from "react-router-dom"
import { ArrowLeft, Save, Folder } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function CategoryForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [cat, setCat] = useState<Category>({
    name: "",
    description: "",
  })

  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (id) {
      getCategory(id).then((res) => setCat(res.data))
    }
  }, [id])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      setLoading(true)
      if (id) await updateCategory(id, cat)
      else await createCategory(cat)
      navigate("/categories")
    } finally {
      setLoading(false)
    }
  }

  const isEdit = Boolean(id)

  return (
    <div className="min-h-screen bg-background">
      <main className="p-4 lg:p-6 max-w-3xl mx-auto space-y-6">
        {/* Header / Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-primary/15 flex items-center justify-center">
              <Folder className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {isEdit ? "Edit Category" : "New Category"}
              </h1>
              <p className="text-sm text-muted-foreground">
                {isEdit
                  ? "Update the details of this category."
                  : "Create a category to group similar products."}
              </p>
            </div>
          </div>

          <Link to="/categories" className="hidden sm:inline-flex">
            <Button variant="outline" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
        </div>

        {/* Form Card */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base">
              {isEdit ? "Category details" : "Category information"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Category name <span className="text-destructive">*</span>
                </label>
                <Input
                  required
                  value={cat.name}
                  onChange={(e) => setCat({ ...cat, name: e.target.value })}
                  placeholder="e.g. Electronics"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Description
                </label>
                <Textarea
                  value={cat.description}
                  onChange={(e) => setCat({ ...cat, description: e.target.value })}
                  placeholder="Describe what types of products belong to this category."
                  rows={4}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/categories")}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading} className="gap-2">
                  <Save className="h-4 w-4" />
                  {loading ? "Saving..." : "Save"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Mobile back button */}
        <div className="sm:hidden">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 px-0"
            onClick={() => navigate("/categories")}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to categories
          </Button>
        </div>
      </main>
    </div>
  )
}
