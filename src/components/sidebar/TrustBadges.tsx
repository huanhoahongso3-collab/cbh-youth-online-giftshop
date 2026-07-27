import { Award, ShieldCheck, Truck, Headset, type LucideIcon } from "lucide-react";

const badges: { icon: LucideIcon; title: string; subtitle: string }[] = [
  { icon: Award, title: "Sản phẩm chính hãng", subtitle: "Thiết kế độc quyền" },
  { icon: ShieldCheck, title: "Chất lượng đảm bảo", subtitle: "Kiểm tra kỹ trước khi gửi" },
  { icon: Truck, title: "Giao hàng toàn quốc", subtitle: "Nhanh chóng & an toàn" },
  { icon: Headset, title: "Hỗ trợ 24/7", subtitle: "Đội ngũ luôn sẵn sàng" },
];

export default function TrustBadges() {
  return (
    <div className="rounded-2xl bg-white p-4">
      <ul className="space-y-4">
        {badges.map((badge) => {
          const Icon = badge.icon;
          return (
            <li key={badge.title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-green-200 text-green-600">
                <Icon className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">{badge.title}</p>
                <p className="text-xs text-slate-500">{badge.subtitle}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
