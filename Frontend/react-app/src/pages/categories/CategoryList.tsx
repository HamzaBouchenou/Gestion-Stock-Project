import { useEffect, useState } from "react";
import { getCategories, deleteCategory } from "../../api/categoryService";
import { Link } from "react-router-dom";

interface Category {
  id?: number | string; 
  name: string;
  description: string;
}

export default function CategoryList() {
  const [categories, setCategories] = useState<Category[]>([]);

  const load = () => getCategories().then(res => setCategories(res.data));

  useEffect(() => { 
    load(); 
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">📂 Catégories</h2>

        <Link
          to="/categories/new"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow"
        >
          + Nouvelle Catégorie
        </Link>
      </div>

      {/* TABLE CONTAINER */}
      <div className="bg-white shadow-xl rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr className="text-left">
              <th className="p-4 font-semibold text-gray-700">Nom</th>
              <th className="p-4 font-semibold text-gray-700">Description</th>
              <th className="p-4 font-semibold text-gray-700 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.length === 0 && (
              <tr>
                <td colSpan={3} className="p-6 text-center text-gray-500">
                  Aucune catégorie trouvée.
                </td>
              </tr>
            )}

            {categories.map((c) => (
              <tr
                key={c.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-4 font-medium text-gray-800">{c.name}</td>
                <td className="p-4 text-gray-600">{c.description}</td>

                <td className="p-4 text-center">
                  <div className="flex items-center justify-center gap-4">

                    <Link
                      to={`/categories/edit/${c.id}`}
                      className="px-3 py-1 rounded-lg text-yellow-700 bg-yellow-100 hover:bg-yellow-200 transition"
                    >
                      Modifier
                    </Link>

                    <button
                      onClick={() => c.id && deleteCategory(c.id).then(() => load())}
                      className="px-3 py-1 rounded-lg text-red-700 bg-red-100 hover:bg-red-200 transition"
                    >
                      Supprimer
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
