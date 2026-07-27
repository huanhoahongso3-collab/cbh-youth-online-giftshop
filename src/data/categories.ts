import {
  LayoutGrid,
  Shirt,
  KeyRound,
  Smile,
  PenLine,
  NotebookText,
  ShoppingBag,
  Watch,
  type LucideIcon,
} from "lucide-react";

export type Category = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export const categories: Category[] = [
  { id: "all", label: "Tất cả", icon: LayoutGrid },
  { id: "ao-thun", label: "Áo thun", icon: Shirt },
  { id: "moc-khoa", label: "Móc khóa", icon: KeyRound },
  { id: "sticker", label: "Sticker", icon: Smile },
  { id: "but-viet", label: "Bút viết", icon: PenLine },
  { id: "so-tay", label: "Sổ tay", icon: NotebookText },
  { id: "balo-tui", label: "Balo - Túi", icon: ShoppingBag },
  { id: "phu-kien", label: "Phụ kiện", icon: Watch },
];
