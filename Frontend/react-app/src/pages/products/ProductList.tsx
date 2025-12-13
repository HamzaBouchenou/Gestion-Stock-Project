import { useEffect, useState } from "react";
import { getProducts, deleteProduct, searchProducts,Product } from "../../api/productService";
import { Link } from "react-router-dom";


export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [keyword, setKeyword] = useState<string>("");

  const loadProducts = () => {
    getProducts().then((res: { data: Product[] }) => setProducts(res.data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSearch = async () => {
    if (keyword.trim() === "") {
      loadProducts();
    } else {
      const res = await searchProducts(keyword);
      setProducts(res.data as Product[]);
    }
  };

  const handleDelete = async (id: number) => {
    await deleteProduct(id);
    loadProducts();
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Produits</h2>
        <Link
          to="/products/new"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          + Nouveau Produit
        </Link>
      </div>

      <div className="flex space-x-3 mb-4">
        <input
          className="border px-3 py-2 rounded w-72"
          placeholder="Recherche..."
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-gray-800 text-white rounded"
        >
          Rechercher
        </button>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Nom</th>
            <th className="p-2 border">SKU</th>
            <th className="p-2 border">Prix</th>
            <th className="p-2 border">Stock</th>
            <th className="p-2 border">Catégorie</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border">
              <td className="p-2 border">{p.name}</td>
              <td className="p-2 border">{p.sku}</td>
              <td className="p-2 border">{p.price} MAD</td>
              <td className="p-2 border">
                {p.stockQuantity <= 10 ? (
                  <span className="px-2 py-1 bg-red-500 text-white rounded">
                    Low
                  </span>
                ) : (
                  p.stockQuantity
                )}
              </td>
              <td className="p-2 border">{p.category?.name}</td>

              <td className="p-2 flex space-x-2">
                <Link to={`/products/${p.id}`} className="text-blue-600">
                  Voir
                </Link>
                <Link to={`/products/edit/${p.id}`} className="text-yellow-600">
                  Modifier
                </Link>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="text-red-600"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
