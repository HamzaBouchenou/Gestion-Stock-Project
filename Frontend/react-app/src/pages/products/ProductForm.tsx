import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { createProduct, getProduct, updateProduct } from "../../api/productService";
import type { Product as ApiProduct } from "../../api/productService";
import { getCategories } from "../../api/categoryService";
import type { Category as ApiCategory } from "../../api/categoryService";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Loader2, Save } from "lucide-react";

export default function ProductForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [product, setProduct] = useState<ApiProduct>({
    name: "",
    sku: "",
    description: "",
    price: 0,
    stockQuantity: 0,
    imageUrl: "",
    category: { id: 0 } as any,
  } as ApiProduct);

  const normalizeProduct = (p: ApiProduct): ApiProduct => ({
    ...p,
    sku: p.sku ?? "",
    description: p.description ?? "",
    price: p.price ?? 0,
    stockQuantity: p.stockQuantity ?? 0,
    imageUrl: p.imageUrl ?? "",
    category: p.category ?? ({ id: 0 } as any),
  });

  useEffect(() => {
    setLoading(true);
    Promise.all([
      getCategories().then(res => setCategories(res.data)),
      id ? getProduct(id).then(res => setProduct(normalizeProduct(res.data))) : Promise.resolve(),
    ]).finally(() => setLoading(false));
  }, [id]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setProduct(prev => {
      const base = prev as any;
      if (name === "price" || name === "stockQuantity") {
        return { ...base, [name]: Number(value) } as ApiProduct;
      }
      if (name === "category") {
        return { ...base, category: { id: Number(value) } } as ApiProduct;
      }
      return { ...base, [name]: value } as ApiProduct;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!product.name || product.price <= 0 || !product.category?.id) return;

    try {
      setSaving(true);
      if (id) await updateProduct(id, product);
      else await createProduct(product);
      navigate("/products");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F14] flex items-center justify-center text-gray-400">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F14] text-white px-6 py-8">
      <div className="max-w-4xl mx-auto space-y-6">

        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Link to="/products" className="hover:text-white flex items-center gap-1">
            <ArrowLeft size={14} /> Produits
          </Link>
          <span>/</span>
          <span className="text-white">
            {id ? "Modifier" : "Ajouter"}
          </span>
        </div>

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">
              {id ? "Modifier le produit" : "Nouveau produit"}
            </h1>
            <p className="text-sm text-gray-400">
              Informations générales et stock
            </p>
          </div>
        </div>

        {/* FORM CARD */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl shadow-xl">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">

            {/* SECTION 1 */}
            <div>
              <h3 className="text-sm font-semibold text-gray-300 mb-4">
                Informations produit
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  name="name"
                  value={product.name}
                  onChange={handleChange}
                  placeholder="Nom du produit"
                  className="input-dark"
                />

                <input
                  name="sku"
                  value={product.sku}
                  onChange={handleChange}
                  placeholder="SKU"
                  className="input-dark"
                />
              </div>
            </div>

            {/* SECTION 2 */}
            <div>
              <h3 className="text-sm font-semibold text-gray-300 mb-4">
                Prix & Stock
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="number"
                  name="price"
                  value={product.price}
                  onChange={handleChange}
                  placeholder="Prix (DH)"
                  className="input-dark"
                />

                <input
                  type="number"
                  name="stockQuantity"
                  value={product.stockQuantity}
                  onChange={handleChange}
                  placeholder="Stock"
                  className="input-dark"
                />
              </div>
            </div>

            {/* SECTION 3 */}
            <div>
              <h3 className="text-sm font-semibold text-gray-300 mb-4">
                Détails
              </h3>

              <textarea
                name="description"
                value={product.description}
                onChange={handleChange}
                rows={3}
                placeholder="Description"
                className="input-dark"
              />

              <input
                name="imageUrl"
                value={product.imageUrl}
                onChange={handleChange}
                placeholder="Image URL"
                className="input-dark mt-3"
              />

              <select
                name="category"
                value={product.category?.id || 0}
                onChange={handleChange}
                className="input-dark mt-3"
              >
                <option value={0}>-- Catégorie --</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-3 border-t border-gray-800 pt-4">
              <button
                type="button"
                onClick={() => navigate("/products")}
                className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600"
              >
                Annuler
              </button>

              <button
                disabled={saving}
                className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
              >
                {saving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                Enregistrer
              </button>
            </div>

          </form>
        </div>
      </div>

      {/* Tailwind helper */}
      <style>
        {`
          .input-dark {
            width: 100%;
            background: #0B0F14;
            border: 1px solid #374151;
            border-radius: 0.5rem;
            padding: 0.5rem 0.75rem;
            color: white;
            outline: none;
          }
          .input-dark:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 1px #2563eb;
          }
        `}
      </style>
    </div>
  );
}
