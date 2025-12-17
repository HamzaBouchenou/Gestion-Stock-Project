import { useEffect, useState, FormEvent } from "react"
import {
  createCategory,
  getCategory,
  updateCategory,
  Category,
} from "../../api/categoryService"
import { useNavigate, useParams, Link } from "react-router-dom"
import { ArrowLeft, Save } from "lucide-react"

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

  return (
    <div className="min-h-screen bg-background text-white lg:pl-64">
      <div className="p-6 max-w-2xl">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold">
              {id ? "✏️ Modifiy the category" : "➕ Nouvelle catégorie"}
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              {id
                ? "Update infos of the category"
                : "Create new category of products"}
            </p>
          </div>

          <Link
            to="/categories"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
        </div>

        {/* FORM CARD */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl shadow-xl p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* NAME */}
            <div>
              <label className="block text-sm font-medium mb-2">
                category's Name
              </label>
              <input
                required
                value={cat.name}
                onChange={(e) =>
                  setCat({ ...cat, name: e.target.value })
                }
                placeholder="Ex: Électronics"
                className="w-full bg-[#0B0F14] border border-gray-700 rounded-lg px-4 py-2.5
                           focus:border-blue-500 outline-none"
              />
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>
              <textarea
                value={cat.description}
                onChange={(e) =>
                  setCat({ ...cat, description: e.target.value })
                }
                placeholder="Describe the categorie..."
                className="w-full bg-[#0B0F14] border border-gray-700 rounded-lg px-4 py-2.5
                           h-32 resize-none focus:border-blue-500 outline-none"
              />
            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-800">
              <Link
                to="/categories"
                className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-5 py-2 rounded-lg
                           bg-blue-600 hover:bg-blue-700 text-sm font-medium"
              >
                <Save size={16} />
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
