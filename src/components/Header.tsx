"use client";

import Image from "next/image";
import { Search, ChevronDown, ShoppingCart, User } from "lucide-react";

const navLinks = [
  { label: "Trang chủ", href: "#", active: true },
  { label: "Sản phẩm", href: "#", dropdown: true },
  { label: "Bộ sưu tập", href: "#" },
  { label: "Giới thiệu", href: "#" },
  { label: "Liên hệ", href: "#" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white">
      <div className="mx-auto flex h-[70px] max-w-[1280px] items-center justify-between gap-6 px-6">
        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2">
          <Image
            src="/assets/logo.png"
            alt="Giftshop Chuyên Biên Hòa"
            width={36}
            height={36}
            className="h-9 w-9"
            priority
          />
          <span className="leading-tight">
            <span className="block text-base font-bold text-slate-800">Giftshop</span>
            <span className="block text-xs text-slate-500">Chuyên Biên Hòa</span>
          </span>
        </a>

        {/* Search */}
        <div className="hidden max-w-xs flex-1 md:block">
          <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2.5">
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
            />
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
          </div>
        </div>

        {/* Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`flex items-center gap-1 pb-1 text-sm font-medium ${
                link.active
                  ? "border-b-2 border-green-600 text-green-600"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {link.label}
              {link.dropdown && <ChevronDown className="h-3.5 w-3.5" />}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button className="relative flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
            <span className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white">
                2
              </span>
            </span>
            <span className="hidden sm:inline">Giỏ hàng</span>
          </button>
          <button className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
            <User className="h-5 w-5" />
            <span className="hidden sm:inline">Đăng nhập</span>
          </button>
        </div>
      </div>
    </header>
  );
}
