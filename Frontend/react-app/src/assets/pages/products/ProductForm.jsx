import { useEffect, useState } from "react";
import { createProduct, getProduct, updateProduct } from "../../api/productService";
import { getCategories } from "../../api/categoryService";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [product, setProduct] = useState({
    name: "",
    sku: "",
    description: "",
    price: "",
    stockQuantity: "",
    imageUrl: "",
    category: { id: "" }
  });

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data));

    if (id) {
      getProduct(id).then((res) => setProduct(res.data));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (id) await updateProduct(id, product);
    else await createProduct(product);

    navigate("/products");
  };

  return (
    <div className="max-w-2xl mx-auto p-6">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        {id ? "✏️ Modifier Produit" : "➕ Ajouter Produit"}
      </h2>

      {/* FORM CARD */}
      <div className="bg-white rounded-lg shadow p-6">
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* NAME */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Nom</label>
            <input
              className="border border-gray-300 p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Nom du produit"
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
            />
          </div>

          {/* SKU & PRICE */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-semibold text-gray-700">SKU</label>
              <input
                className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="SKU unique"
                value={product.sku}
                onChange={(e) => setProduct({ ...product, sku: e.target.value })}
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Prix (DH)</label>
              <input
                className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="0.00"
                type="number"
                value={product.price}
                onChange={(e) => setProduct({ ...product, price: e.target.value })}
              />
            </div>
          </div>

          {/* STOCK QUANTITY */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Quantité en stock
            </label>
            <input
              type="number"
              className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="0"
              value={product.stockQuantity}
              onChange={(e) =>
                setProduct({ ...product, stockQuantity: parseInt(e.target.value) })
              }
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Description</label>
            <textarea
              className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Description du produit"
              rows="3"
              value={product.description}
              onChange={(e) =>
                setProduct({ ...product, description: e.target.value })
              }
            />
          </div>

          {/* IMAGE URL */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Image URL</label>
            <input
              className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="https://exemple.com/image.jpg"
              value={product.imageUrl}
              onChange={(e) => setProduct({ ...product, imageUrl: e.target.value })}
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Catégorie</label>
            <select
              className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              value={product.category?.id}
              onChange={(e) =>
                setProduct({ ...product, category: { id: e.target.value } })
              }
            >
              <option value="">-- Choisir une catégorie --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* BUTTONS */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg"
            >
              Annuler
            </button>

            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow"
            >
              Enregistrer
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
