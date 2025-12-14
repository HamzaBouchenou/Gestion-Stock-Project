import { useEffect, useState } from "react"
import { getCategories, deleteCategory } from "../../api/categoryService"
import { Link } from "react-router-dom"
import { Trash2, Pencil, AlertTriangle } from "lucide-react"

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

  return (
    <div className="p-6 text-white">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold">📂 Catégories</h2>
          <p className="text-sm text-gray-400">
            Gestion des catégories de produits
          </p>
        </div>

        <Link
          to="/categories/new"
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm"
        >
          + Nouvelle catégorie
        </Link>
      </div>

      {/* TABLE */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-sm">
          <thead className="bg-[#0B0F14] border-b border-gray-800">
            <tr className="text-left text-gray-400">
              <th className="p-4">Nom</th>
              <th className="p-4">Description</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="p-6 text-center text-gray-400"
                >
                  Aucune catégorie trouvée
                </td>
              </tr>
            )}

            {categories.map((c) => (
              <tr
                key={c.id}
                className="border-b border-gray-800 hover:bg-gray-800/40 transition"
              >
                <td className="p-4 font-medium">{c.name}</td>
                <td className="p-4 text-gray-400">
                  {c.description || "—"}
                </td>

                <td className="p-4">
                  <div className="flex justify-end gap-3">
                    <Link
                      to={`/categories/edit/${c.id}`}
                      className="p-2 rounded-lg hover:bg-yellow-500/10 text-yellow-400"
                    >
                      <Pencil size={16} />
                    </Link>

                    <button
                      onClick={() => setDeleteTarget(c)}
                      className="p-2 rounded-lg hover:bg-red-500/10 text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* DELETE CONFIRMATION CARD */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
          <div className="bg-[#0B0F14] border border-gray-800 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-red-500/20 flex items-center justify-center">
                <AlertTriangle className="text-red-400" />
              </div>
              <h3 className="text-lg font-semibold">
                Supprimer catégorie
              </h3>
            </div>

            <p className="text-sm text-gray-400 mb-6">
              Êtes-vous sûr de vouloir supprimer la catégorie{" "}
              <span className="text-white font-medium">
                {deleteTarget.name}
              </span>
              ? Cette action est irréversible.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm"
              >
                Annuler
              </button>

              <button
                disabled={loading}
                onClick={confirmDelete}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-sm"
              >
                {loading ? "Suppression..." : "Supprimer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
