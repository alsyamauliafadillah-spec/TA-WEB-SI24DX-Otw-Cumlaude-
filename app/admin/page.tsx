
"use client";

import Link from "next/link";
import { useState } from "react";

const menuItems = [
  { label: "Dashboard", icon: "▦", href: "/admin" },
  { label: "Verifikasi Seller", icon: "♢", href: "/admin/verification" },
  { label: "Manajemen Pengguna", icon: "♙", href: "/admin/users" },
  { label: "Manajemen Produk", icon: "◇", href: "/admin/products" },
  { label: "Manajemen Pesanan", icon: "▣", href: "/admin/orders" },
  { label: "Keuangan", icon: "▤", href: "/admin/finance" },
  { label: "Laporan", icon: "▥", href: "/admin/reports" },
  { label: "Pengaduan & Bantuan", icon: "▢", href: "/admin/support" },
  { label: "Pengaturan", icon: "⚙", href: "/admin/settings" },
];

const statistics = [
  { label: "Total Customer terdaftar", value: "1.246", color: "bg-emerald-100" },
  { label: "Total Seller terdaftar", value: "4", color: "bg-emerald-100" },
  { label: "Seller menunggu verifikasi", value: "1", color: "bg-orange-100" },
  { label: "Produk aktif", value: "13", color: "bg-emerald-100" },
  { label: "Total transaksi", value: "25", color: "bg-emerald-100" },
  { label: "Transaksi berhasil", value: "20", color: "bg-emerald-100" },
  { label: "Transaksi dibatalkan", value: "1", color: "bg-orange-100" },
  { label: "Pendapatan komisi", value: "Rp63.410", color: "bg-sky-100" },
  { label: "Biaya layanan Customer", value: "Rp20.000", color: "bg-sky-100" },
];

const transactionData = [
  { day: "Kam", value: 2 },
  { day: "Jum", value: 3 },
  { day: "Sab", value: 2 },
  { day: "Min", value: 4 },
  { day: "Sen", value: 2 },
  { day: "Sel", value: 5 },
  { day: "Rab", value: 2 },
];

const commissionData = [
  { day: "Kam", value: 5640 },
  { day: "Jum", value: 11310 },
  { day: "Sab", value: 5560 },
  { day: "Min", value: 12830 },
  { day: "Sen", value: 5640 },
  { day: "Sel", value: 16870 },
  { day: "Rab", value: 5560 },
];

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className={`mb-4 h-2 w-2 rounded-full ${color}`} />
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight text-[#16483f]">
        {value}
      </p>
    </div>
  );
}

function BarChart({
  title,
  data,
  formatValue,
}: {
  title: string;
  data: { day: string; value: number }[];
  formatValue?: (value: number) => string;
}) {
  const maxValue = Math.max(...data.map((item) => item.value));

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <h2 className="mb-7 text-base font-bold text-[#16483f]">{title}</h2>
      <div className="flex h-44 items-end justify-around gap-3 border-b border-slate-100 px-1">
        {data.map((item) => (
          <div
            key={item.day}
            className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
          >
            <span className="text-[10px] font-semibold text-slate-500 sm:text-xs">
              {formatValue ? formatValue(item.value) : item.value}
            </span>
            <div
              className="w-full max-w-10 rounded-t-lg bg-[#287b6a] transition-all hover:bg-[#16483f]"
              style={{ height: `${(item.value / maxValue) * 78}%` }}
              title={`${item.day}: ${item.value}`}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-around gap-3">
        {data.map((item) => (
          <span
            key={item.day}
            className="min-w-0 flex-1 text-center text-[10px] text-slate-500 sm:text-xs"
          >
            {item.day}
          </span>
        ))}
      </div>
    </section>
  );
}

export default function AdminDashboard() {
  const [notificationOpen, setNotificationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f0f5f4] text-slate-700">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-[#103b38] px-4 py-5 text-white lg:flex">
        <Link
          href="/admin"
          className="mb-3 flex h-12 items-center justify-center rounded-xl bg-white"
        >
          <span className="text-xl font-black tracking-tight text-[#16483f]">
            <span className="text-orange-500">♥</span> yumrush
          </span>
        </Link>

        <div className="mb-8 w-fit rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold tracking-wider text-white/90">
          ADMIN CENTER
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const active = item.href === "/admin";

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-white text-[#16483f] shadow-sm"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="w-5 text-center text-base">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/15 pt-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d7ebe5] font-bold text-[#16483f]">
              AR
            </div>
            <div>
              <p className="text-sm font-bold">Admin Rahma</p>
              <p className="text-xs text-white/60">Platform Operations</p>
            </div>
          </div>
          <Link
            href="/"
            className="mt-5 block text-xs font-medium text-white/70 hover:text-white"
          >
            Keluar & pilih POV
          </Link>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between border-b border-slate-100 bg-white/95 px-4 py-3 backdrop-blur sm:px-7">
          <div>
            <p className="text-[10px] font-bold tracking-widest text-slate-400">
              YUMRUSH ADMIN
            </p>
            <h1 className="text-lg font-bold text-[#16483f]">Dashboard</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setNotificationOpen(!notificationOpen)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-[#16483f] hover:bg-slate-50"
              >
                Notifikasi{" "}
                <span className="ml-1 rounded-full bg-orange-100 px-2 py-1 text-orange-700">
                  2
                </span>
              </button>

              {notificationOpen && (
                <div className="absolute right-0 top-12 z-40 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
                  <p className="font-bold text-[#16483f]">Notifikasi</p>
                  <div className="mt-3 space-y-3 text-sm">
                    <p className="rounded-lg bg-orange-50 p-3">
                      Ada 1 seller yang menunggu verifikasi.
                    </p>
                    <p className="rounded-lg bg-slate-50 p-3">
                      Ada laporan baru yang perlu diperiksa.
                    </p>
                  </div>
                </div>
              )}
            </div>
            <div className="hidden text-sm font-semibold text-slate-700 sm:block">
              Admin Rahma
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dcece7] text-xs font-bold text-[#16483f] sm:hidden">
              AR
            </div>
          </div>
        </header>

        <div className="space-y-6 p-4 sm:p-6 lg:p-7">
          <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#103b38] to-[#21645a] p-6 text-white shadow-sm sm:p-8">
            <p className="text-xs font-semibold tracking-widest text-white/70">
              RINGKASAN PLATFORM
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Selamat datang, Admin Rahma
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
              Pantau kesehatan marketplace, verifikasi mitra, dan tindak
              lanjuti laporan dari satu pusat operasi.
            </p>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {statistics.map((item) => (
              <StatCard
                key={item.label}
                label={item.label}
                value={item.value}
                color={item.color}
              />
            ))}
          </section>

          <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <BarChart
              title="Grafik transaksi berhasil"
              data={transactionData}
            />
            <BarChart
              title="Grafik pendapatan komisi"
              data={commissionData}
              formatValue={(value) => value.toLocaleString("id-ID")}
            />
          </section>

          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-[#16483f]">
                  Ringkasan aktivitas platform
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Informasi singkat aktivitas marketplace Yumrush.
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Data simulasi
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-[#f3f8f6] p-4">
                <p className="text-xs text-slate-500">Transaksi berhasil</p>
                <p className="mt-1 text-xl font-bold text-[#16483f]">20</p>
              </div>
              <div className="rounded-xl bg-[#f3f8f6] p-4">
                <p className="text-xs text-slate-500">Seller aktif</p>
                <p className="mt-1 text-xl font-bold text-[#16483f]">3</p>
              </div>
              <div className="rounded-xl bg-[#f3f8f6] p-4">
                <p className="text-xs text-slate-500">Menunggu verifikasi</p>
                <p className="mt-1 text-xl font-bold text-orange-600">1</p>
              </div>
            </div>
          </section>

          <footer className="pb-3 text-center text-xs text-slate-400">
            © 2026 Yumrush Admin Center · Data simulasi untuk keperluan
            demonstrasi.
          </footer>
        </div>

        <nav className="fixed bottom-0 left-0 right-0 z-30 flex gap-2 overflow-x-auto border-t border-slate-200 bg-white p-2 lg:hidden">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 flex-col items-center rounded-lg px-3 py-2 text-[10px] font-semibold ${
                item.href === "/admin"
                  ? "bg-[#e7f1ee] text-[#16483f]"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
