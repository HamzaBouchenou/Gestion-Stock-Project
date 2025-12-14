import { useEffect, useState } from "react";
import {
  getProducts,
  deleteProduct,
  searchProducts,
  Product,
} from "../../api/productService";
import { getCategories, Category } from "../../api/categoryService";
import { Link } from "react-router-dom";
import {
  Eye,
  Pencil,
  Trash2,
  AlertTriangle,
  Search,
  Filter,
} from "lucide-react";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | "all">(
    "all"
  );

  // DELETE MODAL STATE
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  /** LOAD */
  const loadProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
    setAllProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
    getCategories().then((res) => setCategories(res.data));
  }, []);

  /** AUTO SEARCH */
  useEffect(() => {
    const runSearch = async () => {
      let result = allProducts;

      if (keyword.trim()) {
        const res = await searchProducts(keyword);
        result = res.data;
      }

      if (selectedCategory !== "all") {
        result = result.filter(
          (p) => p.category?.id === selectedCategory
        );
      }

      setProducts(result);
    };

    runSearch();
  }, [keyword, selectedCategory]);

  /** DELETE */
  const confirmDelete = async () => {
    if (!productToDelete) return;

    try {
      setDeleting(true);
      await deleteProduct(productToDelete.id);
      setProductToDelete(null);
      loadProducts();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="p-6 text-white">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold">📦 Produits</h2>
          <p className="text-sm text-gray-400">
            Gestion complète du stock
          </p>
        </div>

        <Link
          to="/products/new"
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm"
        >
          + Nouveau produit
        </Link>
      </div>

      {/* FILTER BAR */}
      <div className="flex flex-wrap gap-4 mb-8">
        {/* SEARCH */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Rechercher un produit..."
            className="bg-[#111827] border border-gray-700 pl-9 pr-4 py-2 rounded-lg w-72 outline-none focus:border-blue-500"
          />
        </div>

        {/* CATEGORY */}
        <div className="relative">
          <Filter
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(
                e.target.value === "all"
                  ? "all"
                  : Number(e.target.value)
              )
            }
            className="bg-[#111827] border border-gray-700 pl-9 pr-4 py-2 rounded-lg outline-none focus:border-blue-500"
          >
            <option value="all">Toutes catégories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => {
          const lowStock = p.stockQuantity <= 10;

          return (
            <div
              key={p.id}
              className="bg-[#111827] rounded-2xl border border-gray-800 shadow-lg overflow-hidden hover:scale-[1.02] transition"
            >
              <img
                src={p.imageUrl}
                className="h-44 w-full object-cover"
              />

              <div className="p-4 space-y-3">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-xs text-gray-400">
                  {p.category?.name || "—"}
                </p>

                <div className="flex justify-between items-center">
                  <span className="text-blue-400 font-bold">
                    {p.price} MAD
                  </span>

                  {lowStock ? (
                    <span className="flex items-center gap-1 text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full">
                      <AlertTriangle size={14} /> Low
                    </span>
                  ) : (
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                      In Stock
                    </span>
                  )}
                </div>

                {/* ACTIONS */}
                <div className="flex justify-end gap-4 pt-3 border-t border-gray-700">
                  <Link
                    to={`/products/${p.id}`}
                    className="hover:text-blue-400"
                  >
                    <Eye size={18} />
                  </Link>
                  <Link
                    to={`/products/edit/${p.id}`}
                    className="hover:text-yellow-400"
                  >
                    <Pencil size={18} />
                  </Link>
                  <button
                    onClick={() => setProductToDelete(p)}
                    className="hover:text-red-400"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* EMPTY */}
      {products.length === 0 && (
        <div className="text-center text-gray-400 mt-20">
          Aucun produit trouvé
        </div>
      )}

      {/* DELETE MODAL */}
      {productToDelete && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-[#111827] border border-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-6 animate-scale-in">
            <div className="flex justify-center mb-4">
              <div className="p-3 rounded-full bg-red-500/20 text-red-400">
                <AlertTriangle size={28} />
              </div>
            </div>

            <h3 className="text-lg font-semibold text-center mb-2">
              Supprimer le produit ?
            </h3>

            <p className="text-sm text-gray-400 text-center mb-6">
              Voulez-vous vraiment supprimer{" "}
              <span className="text-white font-semibold">
                {productToDelete.name}
              </span>{" "}
              ? Cette action est irréversible.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setProductToDelete(null)}
                className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm"
              >
                Annuler
              </button>

              <button
                disabled={deleting}
                onClick={confirmDelete}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-sm"
              >
                {deleting ? "Suppression..." : "Supprimer"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ANIMATION */}
      <style>
        {`
          @keyframes scale-in {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
          .animate-scale-in {
            animation: scale-in 0.2s ease-out;
          }
        `}
      </style>
    </div>
  );
}
