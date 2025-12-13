import { useEffect, useState } from "react";
import { getProduct, increaseStock, decreaseStock, Product } from "../../api/productService";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "@/components/Loader";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState<number>(1);
  const [loadingAction, setLoadingAction] = useState(false);

  const loadProduct = async () => {
    if (!id) return;
    try {
      const res = await getProduct(id);
      setProduct(res.data);
    } catch (err) {
      console.error("Erreur getProduct:", err);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (!product) return <Loader />;

  const handleIncrease = async () => {
    if (!id) return;
    try {
      setLoadingAction(true);
      await increaseStock(id, qty);
      await loadProduct();
      alert("Stock augmenté avec succès !");
    } catch (err) {
      console.error("Erreur lors de l’augmentation:", err);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleDecrease = async () => {
    if (!id) return;
    try {
      setLoadingAction(true);
      await decreaseStock(id, qty);
      await loadProduct();
      alert("Stock diminué avec succès !");
    } catch (err) {
      alert("Stock insuffisant !");
      console.error("Erreur lors de la diminution:", err);
    } finally {
      setLoadingAction(false);
    }
  };

  return (
    <div className="w-full min-h-screen px-6 py-10">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">📦 Détails du produit</h2>
        <button
          onClick={() => navigate("/products")}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-800 shadow"
        >
          ← Retour
        </button>
      </div>

      {/* MAIN CARD */}
      <div className="bg-white rounded-xl shadow-xl p-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* IMAGE */}
          <div className="flex justify-center items-start">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-72 h-72 object-cover rounded-lg shadow"
            />
          </div>

          {/* INFO */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-3xl font-bold text-gray-800">{product.name}</h3>
            <div className="grid grid-cols-2 gap-5 text-gray-700 text-lg">
              <p><span className="font-semibold">SKU :</span> {product.sku}</p>
              <p><span className="font-semibold">Prix :</span> {product.price} MAD</p>
              <p>
                <span className="font-semibold">Stock :</span>
                <span className="ml-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg">
                  {product.stockQuantity}
                </span>
              </p>
              <p>
                <span className="font-semibold">Catégorie :</span>{" "}
                {product.category && "name" in product.category
                  ? product.category.name
                  : String(product.category?.id ?? "Aucune")}
              </p>
            </div>

            {/* DESCRIPTION */}
            <div className="pt-2">
              <p className="font-semibold text-gray-700 text-lg">Description :</p>
              <p className="text-gray-600 text-base mt-1">
                {product.description || "Aucune description"}
              </p>
            </div>
          </div>
        </div>

        {/* STOCK MANAGEMENT */}
        <div className="mt-10 bg-gray-50 p-6 rounded-xl shadow-inner border">
          <h4 className="font-semibold text-gray-800 text-xl mb-4">Gestion du stock</h4>
          <div className="flex flex-wrap items-center gap-4">
            <input
              type="number"
              value={qty}
              min={1}
              className="border p-3 w-32 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) => setQty(Number(e.target.value))}
            />
            <button
              disabled={loadingAction}
              onClick={handleIncrease}
              className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow text-lg"
            >
              + Ajouter
            </button>
            <button
              disabled={loadingAction}
              onClick={handleDecrease}
              className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow text-lg"
            >
              – Retirer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
