
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const reportData = {
  "7 hari": [
    { day: "Sen", orders: 12, revenue: 420000 },
    { day: "Sel", orders: 18, revenue: 580000 },
    { day: "Rab", orders: 15, revenue: 510000 },
    { day: "Kam", orders: 24, revenue: 760000 },
    { day: "Jum", orders: 20, revenue: 680000 },
    { day: "Sab", orders: 31, revenue: 950000 },
    { day: "Min", orders: 27, revenue: 820000 },
  ],
  "30 hari": [
    { day: "1-5", orders: 55, revenue: 1800000 },
    { day: "6-10", orders: 72, revenue: 2400000 },
    { day: "11-15", orders: 68, revenue: 2200000 },
    { day: "16-20", orders: 95, revenue: 3100000 },
    { day: "21-25", orders: 84, revenue: 2800000 },
    { day: "26-30", orders: 110, revenue: 3600000 },
  ],
  "12 bulan": [
    { day: "Jan", orders: 120, revenue: 4200000 },
    { day: "Feb", orders: 145, revenue: 4900000 },
    { day: "Mar", orders: 138, revenue: 4700000 },
    { day: "Apr", orders: 165, revenue: 5500000 },
    { day: "Mei", orders: 180, revenue: 6100000 },
    { day: "Jun", orders: 205, revenue: 6900000 },
    { day: "Jul", orders: 198, revenue: 6700000 },
    { day: "Agu", orders: 225, revenue: 7600000 },
    { day: "Sep", orders: 240, revenue: 8100000 },
    { day: "Okt", orders: 265, revenue: 8900000 },
    { day: "Nov", orders: 290, revenue: 9800000 },
    { day: "Des", orders: 315, revenue: 10600000 },
  ],
};

const sellerPerformance = [
  { name: "Roti Pagi", orders: 128, revenue: 4250000 },
  { name: "Kopi Halaman", orders: 96, revenue: 3180000 },
  { name: "Dapur Kemiling", orders: 84, revenue: 2760000 },
  { name: "Sweet Corner", orders: 63, revenue: 1950000 },
];

const popularProducts = [
  { name: "Croissant Rescue Box", sold: 142, category: "Bakery" },
  { name: "Bakery Surprise Box", sold: 118, category: "Bakery" },
  { name: "Dessert Rescue Box", sold: 96, category: "Dessert" },
  { name: "Tea & Pastry Pair", sold: 74, category: "Snack" },
];

const money = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

export default function AdminReportsPage() {
  const [period, setPeriod] = useState<"7 hari" | "30 hari" | "12 bulan">(
    "7 hari"
  );
  const [chartType, setChartType] = useState<"orders" | "revenue">("orders");

  const currentData = reportData[period];

  const totalOrders = useMemo(
    () => currentData.reduce((sum, item) => sum + item.orders, 0),
    [currentData]
  );

  const totalRevenue = useMemo(
    () => currentData.reduce((sum, item) => sum + item.revenue, 0),
    [currentData]
  );

  const maxValue = Math.max(
    ...currentData.map((item) =>
      chartType === "orders" ? item.orders : item.revenue
    )
  );

  const menuItems = [
    { label: "Dashboard", href: "/admin", icon: "▦" },
    { label: "Verifikasi Seller", href: "/admin/verification", icon: "◇" },
    { label: "Manajemen Pengguna", href: "/admin/users", icon: "♙" },
    { label: "Manajemen Produk", href: "/admin/products", icon: "⬡" },
    { label: "Manajemen Pesanan", href: "/admin/orders", icon: "▤" },
    { label: "Keuangan", href: "/admin/finance", icon: "▣" },
    { label: "Laporan", href: "/admin/reports", icon: "▥" },
    { label: "Pengaduan & Bantuan", href: "/admin/support", icon: "☏" },
    { label: "Pengaturan", href: "/admin/settings", icon: "⚙" },
  ];

  const summaryCards = [
    {
      title: "Total Pesanan",
      value: totalOrders.toLocaleString("id-ID"),
      description: `Dalam periode ${period}`,
      icon: "▤",
    },
    {
      title: "Transaksi Berhasil",
      value: Math.round(totalOrders * 0.88).toLocaleString("id-ID"),
      description: "Estimasi dari data simulasi",
      icon: "✓",
    },
    {
      title: "Total Nilai Transaksi",
      value: money(totalRevenue),
      description: `Dalam periode ${period}`,
      icon: "↗",
    },
    {
      title: "Seller Aktif",
      value: "24",
      description: "Data seller simulasi",
      icon: "♙",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f3f7f6] text-slate-800 md:flex">
      <aside className="w-full shrink-0 bg-[#103c39] text-white md:sticky md:top-0 md:flex md:h-screen md:w-64 md:flex-col">
        <div className="px-5 py-5">
          <div className="rounded-xl bg-white px-4 py-3 text-center font-bold text-[#164b45]">
            Yumrush
          </div>
          <div className="mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            ADMIN CENTER
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:block md:flex-1 md:overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                item.href === "/admin/reports"
                  ? "bg-white font-semibold text-[#164b45]"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden border-t border-white/15 px-5 py-5 text-sm md:block">
          <p className="font-semibold">AR &nbsp; Admin Rahma</p>
          <p className="mt-1 text-xs text-white/60">Platform Operations</p>
          <p className="mt-5 text-xs text-white/70">Keluar & pilih POV</p>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-5 md:px-8">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#63847e]">
              YUMRUSH ADMIN
            </p>
            <h1 className="mt-1 text-xl font-bold text-[#174b45]">
              Laporan
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Analisis aktivitas transaksi dan performa platform.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium">
              Notifikasi <span className="ml-1 text-orange-500">2</span>
            </button>
            <span className="text-sm font-semibold">Admin Rahma</span>
          </div>
        </header>

        <section className="space-y-6 p-4 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-[#174b45]">
                Ringkasan laporan
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Pilih periode untuk melihat ringkasan aktivitas.
              </p>
            </div>

            <select
              value={period}
              onChange={(e) =>
                setPeriod(e.target.value as "7 hari" | "30 hari" | "12 bulan")
              }
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#347d70]"
              aria-label="Pilih periode laporan"
            >
              <option value="7 hari">7 hari terakhir</option>
              <option value="30 hari">30 hari terakhir</option>
              <option value="12 bulan">12 bulan terakhir</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summaryCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eaf5f1] text-lg font-bold text-[#28665c]">
                    {card.icon}
                  </span>
                </div>
                <p className="mt-4 break-words text-2xl font-bold text-[#174b45]">
                  {card.value}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-[#174b45]">
                  Grafik perkembangan
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Perbandingan aktivitas berdasarkan periode pilihan.
                </p>
              </div>

              <div className="flex rounded-xl bg-slate-100 p-1">
                <button
                  onClick={() => setChartType("orders")}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                    chartType === "orders"
                      ? "bg-white text-[#174b45] shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  Pesanan
                </button>
                <button
                  onClick={() => setChartType("revenue")}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                    chartType === "revenue"
                      ? "bg-white text-[#174b45] shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  Nilai transaksi
                </button>
              </div>
            </div>

            <div className="mt-7 flex h-64 items-end gap-2 border-b border-l border-slate-200 px-2 pb-2 sm:gap-4 sm:px-4">
              {currentData.map((item) => {
                const value =
                  chartType === "orders" ? item.orders : item.revenue;
                const height = Math.max((value / maxValue) * 100, 4);

                return (
                  <div
                    key={item.day}
                    className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end"
                  >
                    <span className="mb-2 hidden text-[10px] font-semibold text-[#174b45] sm:block">
                      {chartType === "orders"
                        ? value
                        : `${(value / 1000000).toFixed(1)} jt`}
                    </span>
                    <div className="flex h-[78%] w-full items-end justify-center">
                      <div
                        title={
                          chartType === "orders"
                            ? `${value} pesanan`
                            : money(value)
                        }
                        style={{ height: `${height}%` }}
                        className="w-full max-w-12 rounded-t-lg bg-[#4a9684] transition-all duration-300 group-hover:bg-[#174b45]"
                      />
                    </div>
                    <span className="mt-2 text-[10px] font-medium text-slate-500 sm:text-xs">
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                {chartType === "orders"
                  ? `Total ${totalOrders.toLocaleString("id-ID")} pesanan`
                  : `Total ${money(totalRevenue)}`}
              </span>
              <span>Periode: {period}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-[#174b45]">
                Performa seller
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Ringkasan aktivitas seller pada data contoh.
              </p>

              <div className="mt-5 space-y-5">
                {sellerPerformance.map((seller, index) => (
                  <div key={seller.name}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eaf5f1] text-xs font-bold text-[#28665c]">
                          {index + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold">
                            {seller.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {seller.orders} pesanan
                          </p>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-[#174b45]">
                        {money(seller.revenue)}
                      </p>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        style={{
                          width: `${(seller.orders / 128) * 100}%`,
                        }}
                        className="h-full rounded-full bg-[#4a9684]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-[#174b45]">
                Produk paling banyak dibeli
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Produk dengan jumlah penjualan tertinggi pada data contoh.
              </p>

              <div className="mt-5 space-y-4">
                {popularProducts.map((product, index) => (
                  <div
                    key={product.name}
                    className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf5f1] text-sm font-bold text-[#28665c]">
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {product.category}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                      {product.sold} terjual
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
            <p className="text-sm font-semibold text-orange-800">
              Informasi data laporan
            </p>
            <p className="mt-1 text-xs leading-5 text-orange-700">
              Seluruh angka, grafik, dan performa pada halaman ini masih
              menggunakan data simulasi. Laporan aktual akan membutuhkan
              integrasi database pesanan, transaksi, dan aktivitas seller.
              Angka pada grafik mengikuti data contoh, bukan hasil transaksi
              riil.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

