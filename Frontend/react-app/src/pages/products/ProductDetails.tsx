import { useEffect, useState } from "react";
import {
  getProduct,
  increaseStock,
  decreaseStock,
  Product,
} from "../../api/productService";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Plus, Minus, Loader2 } from "lucide-react";
import Loader from "@/components/Loader";
import toast from "react-hot-toast";
import StockToast from "@/components/StockToast";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState<number>(1);
  const [loadingAction, setLoadingAction] = useState(false);

  const loadProduct = async () => {
    if (!id) return;
    const res = await getProduct(id);
    setProduct(res.data);
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (!product) return <Loader />;

  const handleIncrease = async () => {
    if (!id || qty <= 0) return;

    try {
      setLoadingAction(true);
      await increaseStock(id, qty);

      toast.custom(() => (
        <StockToast
          type="add"
          qty={qty}
          product={product.name}
        />
      ));

      navigate("/products");
    } catch {
      toast.custom(() => <StockToast type="error" qty={qty} />);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleDecrease = async () => {
    if (!id || qty <= 0) return;

    try {
      setLoadingAction(true);
      await decreaseStock(id, qty);

      toast.custom(() => (
        <StockToast
          type="remove"
          qty={qty}
          product={product.name}
        />
      ));

      navigate("/products");
    } catch {
      toast.custom(() => <StockToast type="error" qty={qty} />);
    } finally {
      setLoadingAction(false);
    }
  };

  const stockColor =
    product.stockQuantity === 0
      ? "bg-red-500/20 text-red-400"
      : product.stockQuantity < 10
      ? "bg-yellow-500/20 text-yellow-400"
      : "bg-green-500/20 text-green-400";

  return (
    <div className="min-h-screen bg-[#0B0F14] text-white px-6 py-8">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Link to="/products" className="hover:text-white flex items-center gap-1">
            <ArrowLeft size={14} /> Produits
          </Link>
          <span>/</span>
          <span className="text-white">Détails</span>
        </div>

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold">{product.name}</h1>
            <p className="text-sm text-gray-400">
              Informations complètes du produit
            </p>
          </div>

          <button
            onClick={() => navigate(`/products/edit/${product.id}`)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm"
          >
             Modifier
          </button>
        </div>

        {/* MAIN CARD */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl shadow-xl p-6">
          <div className="grid lg:grid-cols-3 gap-8">

            {/* IMAGE */}
            <div className="flex justify-center">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-72 h-72 object-cover rounded-xl border border-gray-700"
              />
            </div>

            {/* INFO */}
            <div className="lg:col-span-2 space-y-6">
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <Info label="SKU" value={product.sku} />
                <Info label="Prix" value={`${product.price} MAD`} />
                <Info
                  label="Stock"
                  value={
                    <span className={`px-3 py-1 rounded-lg text-xs ${stockColor}`}>
                      {product.stockQuantity}
                    </span>
                  }
                />
                <Info
                  label="Catégorie"
                  value={
                    product.category && "name" in product.category
                      ? product.category.name
                      : product.category?.id ?? "—"
                  }
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <p className="text-sm font-semibold text-gray-300 mb-1">
                  Description
                </p>
                <p className="text-sm text-gray-400">
                  {product.description || "Aucune description"}
                </p>
              </div>
            </div>
          </div>

          {/* STOCK ACTIONS */}
          <div className="mt-8 border-t border-gray-800 pt-6">
            <h3 className="text-sm font-semibold text-gray-300 mb-4">
              Gestion du stock
            </h3>

            <div className="flex flex-wrap items-center gap-4">
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="input-dark w-32"
              />

              <button
                disabled={loadingAction}
                onClick={handleIncrease}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700"
              >
                {loadingAction ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : (
                  <Plus size={16} />
                )}
                Ajouter
              </button>

              <button
                disabled={loadingAction}
                onClick={handleDecrease}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700"
              >
                {loadingAction ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : (
                  <Minus size={16} />
                )}
                Retirer
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* INPUT STYLE */}
      <style>
        {`
          .input-dark {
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

/* INFO CARD */
function Info({ label, value }: { label: string; value: any }) {
  return (
    <div className="bg-[#0B0F14] border border-gray-800 rounded-lg p-3">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <p className="text-sm text-white">{value}</p>
    </div>
  );
}
