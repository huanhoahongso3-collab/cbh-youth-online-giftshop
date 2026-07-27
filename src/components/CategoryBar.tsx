"use client";

import { useState } from "react";
import { categories } from "@/data/categories";

export default function CategoryBar() {
  const [activeId, setActiveId] = useState("all");

  return (
    <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
      {categories.map((category) => {
        const Icon = category.icon;
        const active = category.id === activeId;
        return (
          <button
            key={category.id}
            onClick={() => setActiveId(category.id)}
            className={`flex flex-col items-center gap-2 rounded-2xl border bg-white px-2 py-4 text-center transition hover:-translate-y-0.5 hover:shadow-md ${
              active ? "border-green-600 text-green-600" : "border-slate-100 text-slate-600"
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.75} />
            <span className="text-xs font-medium">{category.label}</span>
          </button>
        );
      })}
    </div>
  );
}
