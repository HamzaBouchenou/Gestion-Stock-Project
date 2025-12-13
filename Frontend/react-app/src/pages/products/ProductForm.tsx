import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { createProduct, getProduct, updateProduct } from "../../api/productService";
import type { Product as ApiProduct } from "../../api/productService";
import { getCategories } from "../../api/categoryService";
import type { Category as ApiCategory } from "../../api/categoryService";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [product, setProduct] = useState<ApiProduct>({
    name: "",
    sku: "",
    description: "",
    price: 0,
    stockQuantity: 0,
    imageUrl: "",
    category: { id: 0 } as any,
  } as ApiProduct);

  const normalizeProduct = (p: ApiProduct): ApiProduct => {
    return {
      ...p,
      sku: p.sku ?? "",
      description: p.description ?? "",
      price: p.price ?? 0,
      stockQuantity: p.stockQuantity ?? 0,
      imageUrl: p.imageUrl ?? "",
      category: p.category ?? ({ id: 0 } as any),
    } as ApiProduct;
  };

  useEffect(() => {
    getCategories().then(res => setCategories(res.data));
    if (id) getProduct(id).then(res => setProduct(normalizeProduct(res.data)));
  }, [id]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setProduct(prev => {
      const base = prev as any;
      if (name === "price" || name === "stockQuantity") {
        return { ...base, [name]: Number(value) } as ApiProduct;
      } else if (name === "category") {
        return { ...base, category: { id: Number(value) } } as ApiProduct;
      } else {
        return { ...base, [name]: value } as ApiProduct;
      }
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (id) await updateProduct(id, product);
    else await createProduct(product);
    navigate("/products");
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        {id ? "✏️ Modifier Produit" : "➕ Ajouter Produit"}
      </h2>

      <div className="bg-white rounded-lg shadow p-6">
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* NAME */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Nom</label>
            <input
              name="name"
              value={product.name}
              onChange={handleChange}
              className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Nom du produit"
            />
          </div>

          {/* SKU & PRICE */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-semibold text-gray-700">SKU</label>
              <input
                name="sku"
                value={product.sku}
                onChange={handleChange}
                className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="SKU unique"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Prix (DH)</label>
              <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleChange}
                className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* STOCK QUANTITY */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Quantité en stock</label>
            <input
              type="number"
              name="stockQuantity"
              value={product.stockQuantity}
              onChange={handleChange}
              className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="0"
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Description</label>
            <textarea
              name="description"
              value={product.description}
              onChange={handleChange}
              className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Description du produit"
              rows={3}
            />
          </div>

          {/* IMAGE URL */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Image URL</label>
            <input
              name="imageUrl"
              value={product.imageUrl}
              onChange={handleChange}
              className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="https://exemple.com/image.jpg"
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Catégorie</label>
            <select
              name="category"
              value={product.category?.id || 0} // fallback to 0
              onChange={handleChange}
              className="border p-2 rounded w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value={0}>-- Choisir une catégorie --</option>
              {categories.map(c => (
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
