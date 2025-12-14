import { CheckCircle, XCircle, TrendingUp, TrendingDown } from "lucide-react";

type Props = {
  type: "add" | "remove" | "error";
  qty: number;
  product?: string;
};

export default function StockToast({ type, qty, product }: Props) {
  const isAdd = type === "add";
  const isRemove = type === "remove";

  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-[#111827] border border-gray-800 shadow-2xl min-w-[320px] animate-slide-in">
      {/* ICON */}
      <div
        className={`p-2 rounded-lg ${
          isAdd
            ? "bg-green-500/20 text-green-400"
            : isRemove
            ? "bg-red-500/20 text-red-400"
            : "bg-red-500/20 text-red-400"
        }`}
      >
        {isAdd && <TrendingUp size={20} />}
        {isRemove && <TrendingDown size={20} />}
        {type === "error" && <XCircle size={20} />}
      </div>

      {/* CONTENT */}
      <div className="flex-1">
        <p className="text-sm font-semibold text-white">
          {isAdd && "Stock augmenté"}
          {isRemove && "Stock diminué"}
          {type === "error" && "Erreur"}
        </p>

        <p className="text-xs text-gray-400 mt-1">
          {product && <span className="text-gray-300">{product}</span>}{" "}
          {isAdd && `+${qty} unité(s) ajoutée(s)`}
          {isRemove && `-${qty} unité(s) retirée(s)`}
          {type === "error" && "Action impossible"}
        </p>
      </div>

      {/* CHECK */}
      {(isAdd || isRemove) && (
        <CheckCircle
          size={18}
          className={isAdd ? "text-green-400" : "text-red-400"}
        />
      )}
    </div>
  );
}
