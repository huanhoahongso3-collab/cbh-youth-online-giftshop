import { Shirt, KeyRound, Sticker, PenLine, NotebookText, type LucideIcon } from "lucide-react";

export type Product = {
  id: string;
  name: string;
  price: number;
  rating: number;
  sold: number;
  badge?: "Mới" | "Bán chạy";
  icon: LucideIcon;
};

export const products: Product[] = [
  {
    id: "ao-thun-classic",
    name: "Áo thun Chuyên Biên Hòa Classic",
    price: 199000,
    rating: 4.9,
    sold: 156,
    badge: "Mới",
    icon: Shirt,
  },
  {
    id: "moc-khoa-logo",
    name: "Móc khóa logo Chuyên Biên Hòa",
    price: 29000,
    rating: 4.8,
    sold: 342,
    badge: "Bán chạy",
    icon: KeyRound,
  },
  {
    id: "sticker-bo-suu-tap",
    name: "Sticker bộ sưu tập Chuyên Biên Hòa",
    price: 25000,
    rating: 4.8,
    sold: 278,
    badge: "Mới",
    icon: Sticker,
  },
  {
    id: "but-bi",
    name: "Bút bi Chuyên Biên Hòa",
    price: 15000,
    rating: 4.7,
    sold: 189,
    icon: PenLine,
  },
  {
    id: "so-tay-a5",
    name: "Sổ tay Chuyên Biên Hòa A5",
    price: 49000,
    rating: 4.9,
    sold: 201,
    icon: NotebookText,
  },
];

export function formatPrice(price: number): string {
  return `${price.toLocaleString("vi-VN")}đ`;
}
