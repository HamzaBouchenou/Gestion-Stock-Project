import { useEffect, useState, FormEvent } from "react";
import { createCategory, getCategory, updateCategory,Category } from "../../api/categoryService";
import { useNavigate, useParams } from "react-router-dom";


export default function CategoryForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [cat, setCat] = useState<Category>({ name: "", description: "" });

  useEffect(() => {
    if (id) {
      getCategory(id).then((res) => setCat(res.data));
    }
  }, [id]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (id) await updateCategory(id, cat);
    else await createCategory(cat);
    navigate("/categories");
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      {/* TITLE */}
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        {id ? "✏️ Modifier" : "➕ Ajouter"} une Catégorie
      </h2>

      {/* CARD */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* NOM */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              Nom de la catégorie
            </label>
            <input
              className="border border-gray-300 p-3 w-full rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Ex: Électronique"
              value={cat.name}
              onChange={(e) => setCat({ ...cat, name: e.target.value })}
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              Description
            </label>
            <textarea
              className="border border-gray-300 p-3 w-full rounded-lg shadow-sm h-32 resize-none focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Décrivez la catégorie..."
              value={cat.description}
              onChange={(e) => setCat({ ...cat, description: e.target.value })}
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition font-semibold"
          >
            Enregistrer
          </button>
        </form>
      </div>
    </div>
  );
}
