import { Palette, Leaf, HeartHandshake, Award, type LucideIcon } from "lucide-react";

const features: { icon: LucideIcon; title: string; subtitle: string }[] = [
  { icon: Palette, title: "Thiết kế độc quyền", subtitle: "Chỉ có tại Giftshop" },
  { icon: Leaf, title: "Chất liệu cao cấp", subtitle: "Bền đẹp, thân thiện môi trường" },
  {
    icon: HeartHandshake,
    title: "Góp phần phát triển",
    subtitle: "5% doanh thu ủng hộ các hoạt động học sinh",
  },
  {
    icon: Award,
    title: "Tự hào Chuyên Biên Hòa",
    subtitle: "Mang niềm tự hào học sinh đi khắp nơi",
  },
];

export default function FeatureBar() {
  return (
    <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#f4f6f2] p-5 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <div key={feature.title} className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-green-600">
              <Icon className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-800">{feature.title}</p>
              <p className="text-xs text-slate-500">{feature.subtitle}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
