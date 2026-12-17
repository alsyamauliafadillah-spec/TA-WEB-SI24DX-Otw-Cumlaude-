
"use client";

import Link from "next/link";

const menu = [
  { label: "Beranda", href: "/seller", icon: "⌂" },
  { label: "Daftar Produk", href: "/seller/products", icon: "◇" },
  { label: "Pesanan", href: "/seller/orders", icon: "▣" },
  { label: "Riwayat Penjualan", href: "/seller/sales", icon: "▥" },
  { label: "Keuangan", href: "/seller/finance", icon: "▤" },
  { label: "Pengaturan Toko", href: "/seller/settings", icon: "⚙" },
  { label: "Bantuan", href: "/seller/help", icon: "?" },
];

const sales = [
  { day: "10 Des", value: 35 },
  { day: "11 Des", value: 65 },
  { day: "12 Des", value: 35 },
  { day: "13 Des", value: 75 },
  { day: "14 Des", value: 35 },
  { day: "15 Des", value: 95 },
  { day: "16 Des", value: 35 },
];

const orders = [
  {
    id: "YR-1042",
    customer: "Nazwa Putri",
    product: "Croissant Rescue Box × 2",
    total: "Rp65.000",
    status: "Menunggu konfirmasi",
  },
  {
    id: "YR-1041",
    customer: "Raka Mahendra",
    product: "Bakery Surprise Box × 1",
    total: "Rp47.600",
    status: "Menunggu konfirmasi",
  },
  {
    id: "YR-1040",
    customer: "Dina Safira",
    product: "Dessert Rescue Box × 2",
    total: "Rp70.600",
    status: "Sedang diproses",
  },
];

function StatCard({
  icon,
  label,
  value,
  description,
}: {
  icon: string;
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-[#e7eee8] bg-white p-5 shadow-sm">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5eb] text-xl text-[#20583b]">
        {icon}
      </div>
      <p className="text-sm text-[#64736a]">{label}</p>
      <h3 className="mt-1 text-2xl font-bold text-[#194b32]">{value}</h3>
      <p className="mt-2 text-xs text-[#849087]">{description}</p>
    </div>
  );
}

export default function SellerDashboard() {
  return (
    <main className="min-h-screen bg-[#f1f8f2] text-[#294536]">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-[#e5eee6] bg-white px-4 py-5 md:flex">
          <Link href="/seller" className="mb-8 px-2 text-2xl font-black tracking-tight">
            <span className="text-[#174d32]">yum</span>
            <span className="text-[#f28a35]">rush</span>
          </Link>

          <div className="mb-6 w-fit rounded-full bg-[#e2f3e6] px-3 py-1 text-xs font-bold text-[#20583b]">
            SELLER CENTER
          </div>

          <nav className="flex-1 space-y-2">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  item.href === "/seller"
                    ? "bg-[#dff1e3] text-[#20583b]"
                    : "text-[#64736a] hover:bg-[#f1f8f2] hover:text-[#20583b]"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="space-y-4 border-t border-[#e7eee8] pt-5 text-sm font-semibold">
            <Link href="/" className="block text-[#63756a] hover:text-[#174d32]">
              ← Kembali ke Customer
            </Link>
            <Link href="/seller/partnership" className="block text-[#63756a] hover:text-[#174d32]">
              Kemitraan & pilihan POV
            </Link>
          </div>
        </aside>

        {/* Konten utama */}
        <section className="min-w-0 flex-1">
          {/* Header */}
          <header className="flex min-h-16 items-center justify-between border-b border-[#e5eee6] bg-white px-5 py-3 md:px-8">
            <div className="text-sm font-semibold text-[#62736a]">
              Seller Center <span className="mx-2">/</span> Beranda
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#edf2ee] px-3 py-1 text-xs text-[#68776d]">
                Mode prototype
              </span>
              <span className="text-sm font-bold text-[#20583b]">
                Roti Pagi
              </span>
            </div>
          </header>

          <div className="mx-auto max-w-[1500px] space-y-5 p-4 md:p-6 lg:p-8">
            {/* Sambutan */}
            <section className="relative overflow-hidden rounded-3xl border border-[#d9ebdc] bg-[#e5f4e7] p-6 md:p-8">
              <div className="relative z-10">
                <p className="text-xs font-bold tracking-widest text-[#477a58]">
                  RINGKASAN TOKO
                </p>
                <h1 className="mt-2 text-3xl font-bold text-[#174d32] md:text-4xl">
                  Halo, Ayu!
                </h1>
                <p className="mt-2 text-sm text-[#607466]">
                  Pantau pesanan, kelola stok, dan lihat performa Roti Pagi.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#d4ecd8] px-3 py-1 text-xs font-semibold text-[#28623d]">
                    ● Toko buka
                  </span>
                  <span className="rounded-full bg-[#d4ecd8] px-3 py-1 text-xs font-semibold text-[#28623d]">
                    ✓ Terverifikasi · demo
                  </span>
                </div>
              </div>
              <div className="pointer-events-none absolute -right-5 -top-10 hidden text-[190px] font-light text-[#c6e6cd] md:block">
                ♧
              </div>
            </section>

            {/* Statistik */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                icon="▣"
                label="Pesanan baru"
                value="2"
                description="Menunggu konfirmasi"
              />
              <StatCard
                icon="◇"
                label="Produk aktif"
                value="3"
                description="Dari 5 produk"
              />
              <StatCard
                icon="▥"
                label="Produk terjual hari ini"
                value="3"
                description="Unit dari pesanan selesai"
              />
              <StatCard
                icon="▤"
                label="Pendapatan hari ini"
                value="Rp105.640"
                description="Bersih setelah komisi"
              />
            </section>

            {/* Grafik dan aktivitas */}
            <section className="grid gap-5 xl:grid-cols-[1.4fr_0.7fr]">
              <div className="rounded-2xl border border-[#e5eee6] bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-[#28543b]">
                      Performa penjualan
                    </h2>
                    <p className="mt-1 text-xs text-[#89968d]">
                      Nilai produk dari transaksi selesai
                    </p>
                  </div>
                  <select className="rounded-lg border border-[#dfe8e0] bg-white px-3 py-2 text-xs outline-none">
                    <option>7 hari terakhir</option>
                    <option>30 hari terakhir</option>
                    <option>Bulan ini</option>
                  </select>
                </div>

                <div className="mt-8 flex h-44 items-end justify-between gap-3 border-b border-[#e6eee7] px-2">
                  {sales.map((item) => (
                    <div
                      key={item.day}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <div className="flex h-full w-full items-end overflow-hidden rounded-t-lg bg-[#edf5ee]">
                        <div
                          className="w-full rounded-t-lg bg-[#619b70]"
                          style={{ height: `${item.value}%` }}
                        />
                      </div>
                      <span className="whitespace-nowrap text-[10px] text-[#77857b]">
                        {item.day}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs text-[#78877d]">
                  Total periode:{" "}
                  <strong className="text-[#28543b]">Rp1.268.200</strong>
                </p>
              </div>

              <div className="rounded-2xl border border-[#e5eee6] bg-white p-5 shadow-sm">
                <h2 className="font-bold text-[#28543b]">Aktivitas toko</h2>
                <div className="mt-6 space-y-5">
                  <div className="flex gap-3 text-sm">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#64a777]" />
                    <p className="text-[#65756a]">
                      Pesanan baru masuk dan menunggu konfirmasi.
                    </p>
                  </div>
                  <div className="flex gap-3 text-sm">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#64a777]" />
                    <p className="text-[#65756a]">
                      Rekening demo siap menerima pencairan.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Pesanan terbaru */}
            <section className="overflow-hidden rounded-2xl border border-[#e5eee6] bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <h2 className="font-bold text-[#28543b]">Pesanan terbaru</h2>
                <Link
                  href="/seller/orders"
                  className="rounded-xl border border-[#dce8de] px-4 py-2 text-xs font-semibold text-[#28543b] transition hover:bg-[#edf6ef]"
                >
                  Lihat semua pesanan →
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-[#edf5ee] text-xs text-[#607467]">
                    <tr>
                      <th className="px-5 py-4">Nomor pesanan</th>
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Produk</th>
                      <th className="px-5 py-4">Total</th>
                      <th className="px-5 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr
                        key={order.id}
                        className="border-t border-[#edf1ed] text-[#56675b]"
                      >
                        <td className="px-5 py-4 font-bold text-[#28543b]">
                          {order.id}
                        </td>
                        <td className="px-5 py-4">{order.customer}</td>
                        <td className="px-5 py-4">{order.product}</td>
                        <td className="px-5 py-4 font-semibold">
                          {order.total}
                        </td>
                        <td className="px-5 py-4">
                          <span className="inline-block rounded-full bg-[#e4f3e7] px-3 py-1 text-xs font-semibold text-[#39734b]">
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <p className="pb-3 text-center text-xs text-[#8a978e]">
              Yumrush Seller Center · Data simulasi untuk prototype.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
