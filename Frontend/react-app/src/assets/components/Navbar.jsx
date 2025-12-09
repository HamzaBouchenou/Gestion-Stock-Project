import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-gray-900 to-gray-800 text-white shadow-xl border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-10 py-4 flex items-center justify-between">

        {/* LOGO */}
        <h1 className="text-2xl font-bold tracking-wide">
          🏷️ Gestion Stock
        </h1>

        {/* LINKS */}
        <ul className="flex items-center gap-6 text-md font-medium">

          <li>
            <Link
              to="/products"
              className="px-4 py-2 rounded-lg transition-all duration-200
              hover:bg-gray-700 hover:text-blue-400"
            >
              Produits
            </Link>
          </li>

          <li>
            <Link
              to="/categories"
              className="px-4 py-2 rounded-lg transition-all duration-200
              hover:bg-gray-700 hover:text-blue-400"
            >
              Catégories
            </Link>
          </li>

        </ul>

        {/* PROFILE MENU */}
        <div className="relative group">

          {/* AVATAR */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
              A
            </div>
            <span className="font-medium text-sm">Admin</span>
          </div>

          {/* DROPDOWN */}
          <div className="
            absolute right-0 mt-3 w-44 bg-gray-800 border border-gray-700 rounded-xl shadow-xl
            opacity-0 invisible group-hover:opacity-100 group-hover:visible
            transition-all duration-300
          ">
            <ul className="py-2">

              <li>
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-sm hover:bg-gray-700 hover:text-blue-400 transition"
                >
                  Profil
                </Link>
              </li>

              <li>
                <Link
                  to="/settings"
                  className="block px-4 py-2 text-sm hover:bg-gray-700 hover:text-blue-400 transition"
                >
                  Paramètres
                </Link>
              </li>

              <li>
                <button
                  className="block text-left w-full px-4 py-2 text-sm text-red-400
                  hover:text-red-300 hover:bg-red-600/20 transition"
                >
                  Déconnexion
                </button>
              </li>

            </ul>
          </div>

        </div>

      </div>
    </nav>
  );
}
