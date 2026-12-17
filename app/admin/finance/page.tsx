
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Transaction = {
  id: string;
  customer: string;
  seller: string;
  product: string;
  total: number;
  service: number;
  payment: string;
  status: "Berhasil" | "Menunggu pembayaran" | "Diproses";
  date: string;
};

const transactions: Transaction[] = [
  {
    id: "YR-1042",
    customer: "Nazwa Putri",
    seller: "Roti Pagi",
    product: "Croissant Rescue Box",
    total: 65000,
    service: 1000,
    payment: "Bayar di Tempat",
    status: "Menunggu pembayaran",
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
    status: "Berhasil",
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
    status: "Diproses",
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
    status: "Berhasil",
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
    status: "Berhasil",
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
    status: "Berhasil",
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
    status: "Berhasil",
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
    status: "Berhasil",
    date: "15 Des 2026",
  },
];

const money = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

function statusStyle(status: Transaction["status"]) {
  if (status === "Berhasil") return "bg-emerald-100 text-emerald-700";
  if (status === "Diproses") return "bg-blue-100 text-blue-700";
  return "bg-orange-100 text-orange-700";
}

export default function AdminFinancePage() {
  const [statusFilter, setStatusFilter] = useState("Semua");

  const filteredTransactions = useMemo(() => {
    if (statusFilter === "Semua") return transactions;
    return transactions.filter(
      (transaction) => transaction.status === statusFilter
    );
  }, [statusFilter]);

  const successfulTransactions = transactions.filter(
    (item) => item.status === "Berhasil"
  );

  const totalRevenue = successfulTransactions.reduce(
    (sum, item) => sum + item.total,
    0
  );

  const totalService = successfulTransactions.reduce(
    (sum, item) => sum + item.service,
    0
  );

  const pendingTransactions = transactions.filter(
    (item) => item.status !== "Berhasil"
  );

  const pendingAmount = pendingTransactions.reduce(
    (sum, item) => sum + item.total,
    0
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
      title: "Total Transaksi Berhasil",
      value: money(totalRevenue),
      description: `${successfulTransactions.length} transaksi berhasil`,
      icon: "↗",
    },
    {
      title: "Pendapatan Biaya Layanan",
      value: money(totalService),
      description: "Akumulasi biaya layanan transaksi berhasil",
      icon: "▣",
    },
    {
      title: "Transaksi Belum Selesai",
      value: money(pendingAmount),
      description: `${pendingTransactions.length} transaksi perlu dipantau`,
      icon: "◷",
    },
    {
      title: "Jumlah Transaksi",
      value: transactions.length.toString(),
      description: "Seluruh transaksi pada data simulasi",
      icon: "▤",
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
                item.href === "/admin/finance"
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
              Keuangan
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Pantau transaksi dan pendapatan platform Yumrush.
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
          <div className="rounded-2xl border border-[#d6e9e4] bg-[#eaf5f1] p-4">
            <p className="font-semibold text-[#174b45]">
              Ringkasan keuangan platform
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Halaman ini digunakan untuk memantau transaksi, pendapatan biaya
              layanan, dan pembayaran yang belum selesai. Admin tidak mengubah
              saldo seller atau status pembayaran secara manual dari halaman
              ini.
            </p>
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

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Pendapatan platform
              </p>
              <p className="mt-2 text-2xl font-bold text-[#174b45]">
                {money(totalService)}
              </p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-full rounded-full bg-[#3c8b78]" />
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Pendapatan dihitung dari biaya layanan pada transaksi yang
                berstatus berhasil dalam data simulasi.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Nilai transaksi belum selesai
              </p>
              <p className="mt-2 text-2xl font-bold text-orange-600">
                {money(pendingAmount)}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                  {pendingTransactions.length} transaksi
                </span>
                <span className="text-xs text-slate-500">
                  Menunggu atau sedang diproses
                </span>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Nilai ini belum dianggap sebagai pendapatan platform karena
                transaksi belum berstatus berhasil.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5">
              <div>
                <h2 className="font-bold text-[#174b45]">
                  Riwayat transaksi
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Daftar transaksi customer di platform.
                </p>
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#347d70]"
                aria-label="Filter status transaksi"
              >
                <option value="Semua">Semua status</option>
                <option value="Berhasil">Berhasil</option>
                <option value="Diproses">Diproses</option>
                <option value="Menunggu pembayaran">
                  Menunggu pembayaran
                </option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left text-sm">
                <thead className="bg-[#edf4f3] text-xs font-bold text-[#526c67]">
                  <tr>
                    <th className="px-4 py-4">ID Transaksi</th>
                    <th className="px-4 py-4">Customer</th>
                    <th className="px-4 py-4">Seller</th>
                    <th className="px-4 py-4">Produk</th>
                    <th className="px-4 py-4">Total transaksi</th>
                    <th className="px-4 py-4">Biaya layanan</th>
                    <th className="px-4 py-4">Metode pembayaran</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-4 py-4">Tanggal</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-4 py-4 font-bold">
                        {transaction.id}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        {transaction.customer}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        {transaction.seller}
                      </td>
                      <td className="max-w-44 px-4 py-4">
                        {transaction.product}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 font-semibold">
                        {money(transaction.total)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        {money(transaction.service)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        {transaction.payment}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(
                            transaction.status
                          )}`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-slate-500">
                        {transaction.date}
                      </td>
                    </tr>
                  ))}

                  {filteredTransactions.length === 0 && (
                    <tr>
                      <td
                        colSpan={9}
                        className="px-5 py-12 text-center text-slate-500"
                      >
                        Tidak ada transaksi dengan status tersebut.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
              Menampilkan {filteredTransactions.length} dari{" "}
              {transactions.length} transaksi simulasi.
            </div>
          </div>

          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
            <p className="text-sm font-semibold text-orange-800">
              Catatan data simulasi
            </p>
            <p className="mt-1 text-xs leading-5 text-orange-700">
              Angka dan riwayat transaksi pada halaman ini merupakan data
              contoh untuk tampilan antarmuka. Perhitungan keuangan aktual,
              pencairan dana seller, biaya layanan, dan rekonsiliasi pembayaran
              membutuhkan integrasi database serta sistem pembayaran.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
