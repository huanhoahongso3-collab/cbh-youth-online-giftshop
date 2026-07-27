import { Star } from "lucide-react";
import { type Product, formatPrice } from "@/data/products";

const badgeStyles: Record<NonNullable<Product["badge"]>, string> = {
  Mới: "bg-green-600 text-white",
  "Bán chạy": "bg-amber-500 text-white",
};

export default function ProductCard({ product }: { product: Product }) {
  const Icon = product.icon;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white">
      <div className="relative flex aspect-square items-center justify-center rounded-2xl bg-slate-50">
        {product.badge && (
          <span
            className={`absolute left-2 top-2 rounded-lg px-2 py-1 text-[11px] font-semibold ${badgeStyles[product.badge]}`}
          >
            {product.badge}
          </span>
        )}
        <Icon className="h-14 w-14 text-green-600" strokeWidth={1.25} />
      </div>
      <div className="pt-3">
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-800">{product.name}</h3>
        <p className="mt-1 font-bold text-green-600">{formatPrice(product.price)}</p>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
          <span>Đã bán {product.sold}</span>
        </div>
      </div>
    </div>
  );
}
