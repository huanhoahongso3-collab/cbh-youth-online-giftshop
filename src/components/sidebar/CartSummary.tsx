import { ShoppingCart } from "lucide-react";
import { products, formatPrice } from "@/data/products";

const cartItems = [products[0], products[1]].map((p) => ({ ...p, qty: 1 }));
const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

export default function CartSummary() {
  return (
    <div className="rounded-2xl bg-white p-4">
      <div className="flex items-center gap-2">
        <ShoppingCart className="h-5 w-5 text-slate-700" />
        <h3 className="text-sm font-bold text-slate-800">Giỏ hàng của bạn</h3>
        <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-[11px] font-bold text-white">
          {cartItems.length}
        </span>
      </div>

      <ul className="mt-4 space-y-3">
        {cartItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id} className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50">
                <Icon className="h-5 w-5 text-green-600" strokeWidth={1.5} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-800">{item.name}</p>
                <p className="text-sm font-semibold text-green-600">{formatPrice(item.price)}</p>
              </div>
              <span className="text-xs text-slate-500">x{item.qty}</span>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-sm text-slate-600">Tạm tính:</span>
        <span className="text-base font-bold text-green-600">{formatPrice(subtotal)}</span>
      </div>

      <button className="mt-4 w-full rounded-xl bg-green-600 py-3 text-sm font-semibold text-white hover:bg-green-700">
        Xem giỏ hàng
      </button>
    </div>
  );
}
