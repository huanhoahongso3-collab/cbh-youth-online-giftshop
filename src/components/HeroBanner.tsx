import { Shirt, KeyRound, PenLine, NotebookText } from "lucide-react";

const mockupTiles = [
  { icon: Shirt, className: "col-span-2 row-span-2" },
  { icon: KeyRound, className: "" },
  { icon: PenLine, className: "" },
  { icon: NotebookText, className: "col-span-2" },
];

export default function HeroBanner() {
  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-100 via-green-50 to-slate-100 p-8">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold leading-tight text-slate-800">
            Quà tặng lưu niệm <span className="text-green-600">Chuyên Biên Hòa</span>
          </h1>
          <p className="mt-4 max-w-sm text-slate-600">
            Mang dấu ấn Chuyên Biên Hòa đến mọi nơi bạn đi!
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700">
              Mua ngay
            </button>
            <button className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              Xem bộ sưu tập
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 grid-rows-2 gap-3">
          {mockupTiles.map((tile, i) => {
            const Icon = tile.icon;
            return (
              <div
                key={i}
                className={`flex aspect-square items-center justify-center rounded-2xl bg-white shadow-sm ${tile.className}`}
              >
                <Icon className="h-10 w-10 text-green-600" strokeWidth={1.5} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
