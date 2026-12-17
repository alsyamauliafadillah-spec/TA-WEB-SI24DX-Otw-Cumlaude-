
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const transactions = [
  {
    id: "YR-1032",
    date: "16 Des 2026",
    time: "19.45 WIB",
    product: "Croissant Rescue Box",
    quantity: 1,
    price: 32000,
    commission: 1600,
    net: 30400,
    payment: "Bayar di Tempat",
  },
  {
    id: "YR-1031",
    date: "16 Des 2026",
    time: "19.45 WIB",
    product: "Bakery Surprise Box",
    quantity: 2,
    price: 39600,
    commission: 3960,
    net: 75240,
    payment: "QRIS",
  },
  {
    id: "YR-1022",
    date: "15 Des 2026",
    time: "19.45 WIB",
    product: "Bakery Surprise Box",
    quantity: 1,
    price: 39600,
    commission: 1980,
    net: 37620,
    payment: "Bayar di Tempat",
  },
  {
    id: "YR-1021",
    date: "15 Des 2026",
    time: "19.45 WIB",
    product: "Dessert Rescue Box",
    quantity: 2,
    price: 34800,
    commission: 3480,
    net: 66120,
    payment: "QRIS",
  },
  {
    id: "YR-1020",
    date: "15 Des 2026",
    time: "19.45 WIB",
    product: "Tea & Pastry Pair",
    quantity: 3,
    price: 39000,
    commission: 5850,
    net: 111150,
    payment: "Bayar di Tempat",
  },
  {
    id: "YR-1019",
    date: "15 Des 2026",
    time: "19.45 WIB",
    product: "Croissant Rescue Box",
    quantity: 1,
    price: 32000,
    commission: 1600,
    net: 30400,
    payment: "QRIS",
  },
];

const formatRupiah = (amount: number) =>
  "Rp" + amount.toLocaleString("id-ID");

export default function SellerSalesPage() {
  const [period, setPeriod] = useState("7 hari terakhir");
  const [category, setCategory] = useState("Semua");
  const [search, setSearch] = useState("");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const matchesCategory =
        category === "Semua" || item.payment === category;

      const matchesSearch =
        item.id.toLowerCase().includes(search.toLowerCase()) ||
        item.product.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-gray-800">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white p-6 lg:flex lg:flex-col">
          <Link href="/seller" className="mb-10">
            <h1 className="text-2xl font-extrabold text-orange-600">
              yumrush<span className="text-gray-800">.</span>
            </h1>
            <p className="mt-1 text-xs text-gray-400">Seller Center</p>
          </Link>

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Menu utama
          </p>

          <nav className="space-y-2">
            {[
              { label: "Beranda", href: "/seller", icon: "⌂" },
              { label: "Daftar Produk", href: "/seller/products", icon: "▦" },
              { label: "Pesanan", href: "/seller/orders", icon: "▤" },
              { label: "Riwayat Penjualan", href: "/seller/sales", icon: "▥" },
              { label: "Keuangan", href: "/seller/finance", icon: "Rp" },
              { label: "Pengaturan Toko", href: "/seller/settings", icon: "⚙" },
              { label: "Bantuan", href: "/seller/help", icon: "?" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  item.href === "/seller/sales"
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-orange-600"
                }`}
              >
                <span className="w-5 text-center font-bold">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-orange-50 p-4">
            <p className="text-sm font-bold text-gray-800">Roti Pagi</p>
            <p className="mt-1 text-xs text-gray-500">Akun Seller</p>
            <Link
              href="/"
              className="mt-4 block text-xs font-semibold text-orange-600 hover:underline"
            >
              Kembali ke halaman utama →
            </Link>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-5 py-4 sm:px-8">
            <div>
              <p className="text-xs text-gray-400">Seller Center / Riwayat Penjualan</p>
              <h2 className="mt-1 text-lg font-bold sm:text-xl">
                Riwayat Penjualan
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold">Ayu Pratama</p>
                <p className="text-xs text-gray-400">Pemilik Toko</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-600">
                AP
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-6 p-5 sm:p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h1 className="text-2xl font-bold">Riwayat Penjualan</h1>
                <p className="mt-1 text-sm text-gray-500">
                  Pantau transaksi dan pendapatan toko kamu.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
                >
                  <option>7 hari terakhir</option>
                  <option>30 hari terakhir</option>
                  <option>Bulan ini</option>
                  <option>Semua periode</option>
                </select>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
                >
                  <option>Semua</option>
                  <option>QRIS</option>
                  <option>Bayar di Tempat</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Total penjualan</p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600">
                    ↗
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold">
                  Rp1.268.200
                </h3>
                <p className="mt-2 text-xs text-gray-400">
                  Total transaksi pada periode terpilih
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Komisi Yumrush (5%)</p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-xl text-red-500">
                    %
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold">
                  Rp63.410
                </h3>
                <p className="mt-2 text-xs text-gray-400">
                  Biaya layanan platform sebesar 5%
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Pendapatan bersih</p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-xl text-green-600">
                    ✓
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold text-green-600">
                  Rp1.204.790
                </h3>
                <p className="mt-2 text-xs text-gray-400">
                  Pendapatan setelah dipotong komisi
                </p>
              </div>
            </div>

            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-bold">Riwayat transaksi</h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Daftar transaksi penjualan toko kamu.
                  </p>
                </div>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nomor pesanan atau produk..."
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 sm:max-w-xs"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-left text-sm">
                  <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Pesanan / Tanggal</th>
                      <th className="px-5 py-4 font-semibold">Produk</th>
                      <th className="px-5 py-4 font-semibold">Harga promo / unit</th>
                      <th className="px-5 py-4 font-semibold">Komisi 5%</th>
                      <th className="px-5 py-4 font-semibold">Bersih</th>
                      <th className="px-5 py-4 font-semibold">Pembayaran / Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {filteredTransactions.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-5 py-4">
                          <p className="font-bold text-gray-800">{item.id}</p>
                          <p className="mt-1 text-xs text-gray-400">{item.date}</p>
                          <p className="text-xs text-gray-400">{item.time}</p>
                        </td>
                        <td className="px-5 py-4">
                          <p className="font-medium">{item.product}</p>
                          <p className="mt-1 text-xs text-gray-400">
                            × {item.quantity}
                          </p>
                        </td>
                        <td className="px-5 py-4 font-medium">
                          {formatRupiah(item.price)}
                        </td>
                        <td className="px-5 py-4 text-red-500">
                          {formatRupiah(item.commission)}
                        </td>
                        <td className="px-5 py-4 font-bold text-green-600">
                          {formatRupiah(item.net)}
                        </td>
                        <td className="px-5 py-4">
                          <p className="font-medium">{item.payment}</p>
                          <span className="mt-1 inline-flex rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                            Selesai
                          </span>
                        </td>
                      </tr>
                    ))}

                    {filteredTransactions.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-5 py-12 text-center text-gray-400">
                          Transaksi tidak ditemukan.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-400">
                Menampilkan {filteredTransactions.length} dari {transactions.length} transaksi contoh.
              </div>
            </section>

            <p className="text-center text-xs text-gray-400">
              Data penjualan merupakan simulasi untuk kebutuhan prototipe Yumrush.
              Belum terhubung dengan transaksi atau layanan pembayaran nyata.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
