
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type OrderStatus =
  | "Menunggu konfirmasi"
  | "Sedang diproses"
  | "Siap diambil / menunggu kurir"
  | "Selesai";

type Order = {
  id: string;
  customer: string;
  seller: string;
  product: string;
  total: number;
  service: number;
  payment: string;
  pickup: string;
  status: OrderStatus;
  date: string;
};

const initialOrders: Order[] = [
  {
    id: "YR-1042",
    customer: "Nazwa Putri",
    seller: "Roti Pagi",
    product: "Croissant Rescue Box",
    total: 65000,
    service: 1000,
    payment: "Bayar di Tempat",
    pickup: "Pick Up",
    status: "Menunggu konfirmasi",
    date: "16 Des 2026",
  },
  {
    id: "YR-1041",
    customer: "Raka Mahendra",
    seller: "Kopi Halaman",
    product: "Bakery Surprise Box",
    total: 47600,
    service: 1000,
    payment: "QRIS",
    pickup: "Delivery",
    status: "Menunggu konfirmasi",
    date: "16 Des 2026",
  },
  {
    id: "YR-1040",
    customer: "Dina Safira",
    seller: "Dapur Kemiling",
    product: "Dessert Rescue Box",
    total: 70600,
    service: 1000,
    payment: "Bayar di Tempat",
    pickup: "Pick Up",
    status: "Sedang diproses",
    date: "16 Des 2026",
  },
  {
    id: "YR-1039",
    customer: "Aditya Putra",
    seller: "Roti Pagi",
    product: "Tea & Pastry Pair",
    total: 47000,
    service: 1000,
    payment: "QRIS",
    pickup: "Delivery",
    status: "Siap diambil / menunggu kurir",
    date: "16 Des 2026",
  },
  {
    id: "YR-1032",
    customer: "Dina Safira",
    seller: "Kopi Halaman",
    product: "Croissant Rescue Box",
    total: 33000,
    service: 1000,
    payment: "Bayar di Tempat",
    pickup: "Pick Up",
    status: "Selesai",
    date: "16 Des 2026",
  },
  {
    id: "YR-1031",
    customer: "Aditya Putra",
    seller: "Dapur Kemiling",
    product: "Bakery Surprise Box",
    total: 87200,
    service: 1000,
    payment: "QRIS",
    pickup: "Delivery",
    status: "Selesai",
    date: "16 Des 2026",
  },
  {
    id: "YR-1022",
    customer: "Nazwa Putri",
    seller: "Roti Pagi",
    product: "Bakery Surprise Box",
    total: 40600,
    service: 1000,
    payment: "Bayar di Tempat",
    pickup: "Pick Up",
    status: "Selesai",
    date: "15 Des 2026",
  },
  {
    id: "YR-1021",
    customer: "Raka Mahendra",
    seller: "Kopi Halaman",
    product: "Dessert Rescue Box",
    total: 77200,
    service: 1000,
    payment: "QRIS",
    pickup: "Delivery",
    status: "Selesai",
    date: "15 Des 2026",
  },
];

const statusOptions: OrderStatus[] = [
  "Menunggu konfirmasi",
  "Sedang diproses",
  "Siap diambil / menunggu kurir",
  "Selesai",
];

const money = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

function statusStyle(status: OrderStatus) {
  if (status === "Menunggu konfirmasi") return "bg-sky-100 text-sky-800";
  if (status === "Sedang diproses") return "bg-orange-100 text-orange-800";
  if (status === "Siap diambil / menunggu kurir")
    return "bg-blue-100 text-blue-800";
  return "bg-emerald-100 text-emerald-800";
}

function getStatusIndex(status: OrderStatus) {
  return statusOptions.indexOf(status);
}

export default function AdminOrdersPage() {
  const [orders] = useState(initialOrders);
  const [filter, setFilter] = useState("Semua");
  const [selected, setSelected] = useState<Order | null>(null);

  const filteredOrders = useMemo(() => {
    if (filter === "Semua") return orders;
    return orders.filter((order) => order.status === filter);
  }, [orders, filter]);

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
                item.href === "/admin/orders"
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
              Manajemen Pesanan
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Pantau transaksi dan perkembangan pesanan di platform.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium">
              Notifikasi <span className="ml-1 text-orange-500">2</span>
            </button>
            <span className="text-sm font-semibold">Admin Rahma</span>
          </div>
        </header>

        <section className="p-4 md:p-8">
          <div className="mb-5 rounded-2xl border border-[#d6e9e4] bg-[#eaf5f1] p-4">
            <p className="font-semibold text-[#174b45]">
              Pemantauan pesanan
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Admin bertugas memantau transaksi. Pembaruan status operasional
              dilakukan oleh seller atau sistem sesuai tahapan pesanan.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-5 py-5">
              <label htmlFor="order-filter" className="text-sm font-semibold">
                Filter status
              </label>
              <select
                id="order-filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="min-w-44 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#347d70]"
              >
                <option value="Semua">Semua</option>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              <span className="ml-auto text-sm text-slate-500">
                {filteredOrders.length} pesanan
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1150px] text-left text-sm">
                <thead className="bg-[#edf4f3] text-xs font-bold text-[#526c67]">
                  <tr>
                    {[
                      "Pesanan",
                      "Customer / Seller",
                      "Produk",
                      "Total pembayaran",
                      "Layanan",
                      "Pembayaran",
                      "Pengambilan",
                      "Status",
                      "Tanggal",
                      "Aksi",
                    ].map((heading) => (
                      <th key={heading} className="px-3 py-4">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-3 py-4 font-bold">
                        {order.id}
                      </td>
                      <td className="px-3 py-4">
                        <p className="font-medium">{order.customer}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {order.seller}
                        </p>
                      </td>
                      <td className="max-w-40 px-3 py-4">{order.product}</td>
                      <td className="whitespace-nowrap px-3 py-4 font-semibold">
                        {money(order.total)}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4">
                        {money(order.service)}
                      </td>
                      <td className="px-3 py-4">{order.payment}</td>
                      <td className="px-3 py-4">{order.pickup}</td>
                      <td className="px-3 py-4">
                        <span
                          className={`inline-block max-w-40 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-slate-600">
                        {order.date}
                      </td>
                      <td className="px-3 py-4">
                        <button
                          onClick={() => setSelected(order)}
                          className="rounded-xl border border-slate-300 px-3 py-2 font-semibold text-[#285d55] hover:bg-[#edf5f3]"
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td
                        colSpan={10}
                        className="px-5 py-12 text-center text-slate-500"
                      >
                        Tidak ada pesanan dengan status ini.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Data pesanan pada halaman ini masih berupa simulasi.
          </p>
        </section>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-detail-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#63847e]">
                  DETAIL PESANAN
                </p>
                <h2
                  id="order-detail-title"
                  className="mt-1 text-xl font-bold text-[#174b45]"
                >
                  {selected.id}
                </h2>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Tutup detail"
                className="rounded-lg px-3 py-1 text-xl text-slate-500 hover:bg-slate-100"
              >
                ×
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              {[
                ["Customer", selected.customer],
                ["Seller", selected.seller],
                ["Produk", selected.product],
                ["Total pembayaran", money(selected.total)],
                ["Biaya layanan", money(selected.service)],
                ["Pembayaran", selected.payment],
                ["Pengambilan", selected.pickup],
                ["Tanggal", selected.date],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 border-b border-slate-100 pb-3"
                >
                  <span className="text-slate-500">{label}</span>
                  <span className="text-right font-semibold">{value}</span>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-[#174b45]">Status pesanan</h3>
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(
                    selected.status
                  )}`}
                >
                  {selected.status}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {statusOptions.map((status, index) => {
                  const currentIndex = getStatusIndex(selected.status);
                  const isComplete = index < currentIndex;
                  const isCurrent = index === currentIndex;

                  return (
                    <div key={status} className="flex items-start gap-3">
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isComplete || isCurrent
                            ? "bg-[#174b45] text-white"
                            : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {isComplete ? "✓" : index + 1}
                      </div>
                      <div className="min-w-0 pt-1">
                        <p
                          className={`text-sm font-semibold ${
                            isComplete || isCurrent
                              ? "text-[#174b45]"
                              : "text-slate-400"
                          }`}
                        >
                          {status}
                        </p>
                        {isCurrent && (
                          <p className="mt-1 text-xs text-[#63847e]">
                            Status pesanan saat ini
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600">
              Admin hanya memantau perkembangan pesanan. Status diperbarui
              melalui proses seller dan sistem, bukan dari halaman ini.
              Tampilan alur di atas merupakan ilustrasi berdasarkan status
              simulasi, bukan catatan waktu perubahan yang sebenarnya.
            </div>

            <button
              onClick={() => setSelected(null)}
              className="mt-5 w-full rounded-xl bg-[#174b45] px-4 py-3 text-sm font-semibold text-white hover:bg-[#23645a]"
            >
              Tutup detail
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
