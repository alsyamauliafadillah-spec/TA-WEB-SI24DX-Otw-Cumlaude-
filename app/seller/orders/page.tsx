
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Order = {
  id: string;
  customer: string;
  date: string;
  product: string;
  payment: number;
  paymentMethod: string;
  paymentStatus: string;
  pickup: "Pick Up" | "Delivery";
  courier: string;
  status: string;
};

const initialOrders: Order[] = [
  {
    id: "YR-1042",
    customer: "Nazwa Putri",
    date: "16 Des 2026, 19.44 WIB",
    product: "Croissant Rescue Box × 2",
    payment: 65000,
    paymentMethod: "Bayar di Tempat",
    paymentStatus: "Belum lunas",
    pickup: "Pick Up",
    courier: "-",
    status: "Menunggu konfirmasi",
  },
  {
    id: "YR-1041",
    customer: "Raka Mahendra",
    date: "16 Des 2026, 19.39 WIB",
    product: "Bakery Surprise Box × 1",
    payment: 47600,
    paymentMethod: "QRIS",
    paymentStatus: "Terkonfirmasi",
    pickup: "Delivery",
    courier: "Mitra kurir",
    status: "Menunggu konfirmasi",
  },
  {
    id: "YR-1040",
    customer: "Dina Safira",
    date: "16 Des 2026, 19.33 WIB",
    product: "Dessert Rescue Box × 2",
    payment: 70600,
    paymentMethod: "Bayar di Tempat",
    paymentStatus: "Belum lunas",
    pickup: "Pick Up",
    courier: "-",
    status: "Sedang diproses",
  },
  {
    id: "YR-1039",
    customer: "Aditya Putra",
    date: "16 Des 2026, 19.27 WIB",
    product: "Tea & Pastry Pair × 1",
    payment: 47000,
    paymentMethod: "QRIS",
    paymentStatus: "Terkonfirmasi",
    pickup: "Delivery",
    courier: "Mitra kurir",
    status: "Siap diambil / menunggu kurir",
  },
  {
    id: "YR-1032",
    customer: "Dina Safira",
    date: "16 Des 2026, 19.45 WIB",
    product: "Croissant Rescue Box × 1",
    payment: 33000,
    paymentMethod: "Bayar di Tempat",
    paymentStatus: "Terkonfirmasi",
    pickup: "Pick Up",
    courier: "-",
    status: "Selesai",
  },
  {
    id: "YR-1031",
    customer: "Aditya Putra",
    date: "16 Des 2026, 19.45 WIB",
    product: "Bakery Surprise Box × 2",
    payment: 87200,
    paymentMethod: "QRIS",
    paymentStatus: "Terkonfirmasi",
    pickup: "Delivery",
    courier: "Mitra kurir",
    status: "Selesai",
  },
];

const menuItems = [
  { label: "Beranda", href: "/seller", icon: "⌂" },
  { label: "Daftar Produk", href: "/seller/products", icon: "⬡" },
  { label: "Pesanan", href: "/seller/orders", icon: "♧" },
  { label: "Riwayat Penjualan", href: "/seller/sales", icon: "▥" },
  { label: "Keuangan", href: "/seller/finance", icon: "▣" },
  { label: "Pengaturan Toko", href: "/seller/settings", icon: "⚙" },
  { label: "Bantuan", href: "/seller/help", icon: "ⓘ" },
];

const formatRupiah = (value: number) =>
  "Rp" + value.toLocaleString("id-ID");

function getStatusStyle(status: string) {
  if (status === "Selesai") {
    return "bg-[#e1f2e4] text-[#39734b]";
  }
  if (status === "Dibatalkan") {
    return "bg-red-50 text-red-600";
  }
  if (status === "Menunggu konfirmasi") {
    return "bg-[#e4f3e6] text-[#477b51]";
  }
  return "bg-[#e5f3e7] text-[#39734b]";
}

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [filter, setFilter] = useState("Semua");

  const filteredOrders = useMemo(() => {
    if (filter === "Semua") return orders;
    return orders.filter((order) => order.status === filter);
  }, [orders, filter]);

  function updateStatus(id: string, status: string) {
    setOrders((current) =>
      current.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );
  }

  function cancelOrder(order: Order) {
    const confirmed = window.confirm(
      `Yakin ingin membatalkan pesanan ${order.id}?`
    );

    if (confirmed) {
      updateStatus(order.id, "Dibatalkan");
    }
  }

  function renderActions(order: Order) {
    if (order.status === "Menunggu konfirmasi") {
      return (
        <>
          <button
            onClick={() => updateStatus(order.id, "Sedang diproses")}
            className="w-full rounded-xl border border-[#d7e2d8] px-3 py-2.5 text-xs font-bold text-[#315f40] transition hover:bg-[#eaf5eb]"
          >
            Terima pesanan
          </button>
          <button
            onClick={() => cancelOrder(order)}
            className="w-full rounded-xl border border-[#d7e2d8] px-3 py-2.5 text-xs font-bold text-[#315f40] transition hover:bg-[#fff1f1] hover:text-red-600"
          >
            Batalkan
          </button>
        </>
      );
    }

    if (order.status === "Sedang diproses") {
      return (
        <>
          <button
            onClick={() =>
              updateStatus(order.id, "Siap diambil / menunggu kurir")
            }
            className="w-full rounded-xl border border-[#d7e2d8] px-3 py-2.5 text-xs font-bold text-[#315f40] transition hover:bg-[#eaf5eb]"
          >
            Tandai siap
          </button>
          <button
            onClick={() => cancelOrder(order)}
            className="w-full rounded-xl border border-[#d7e2d8] px-3 py-2.5 text-xs font-bold text-[#315f40] transition hover:bg-[#fff1f1] hover:text-red-600"
          >
            Batalkan
          </button>
        </>
      );
    }

    if (order.status === "Siap diambil / menunggu kurir") {
      return (
        <>
          <button
            onClick={() => updateStatus(order.id, "Selesai")}
            className="w-full rounded-xl border border-[#d7e2d8] px-3 py-2.5 text-xs font-bold text-[#315f40] transition hover:bg-[#eaf5eb]"
          >
            Selesaikan pesanan
          </button>
          <span className="block text-center text-[11px] text-[#89958c]">
            Konfirmasi setelah pesanan diterima
          </span>
        </>
      );
    }

    return (
      <span className="block py-2 text-center text-xs text-[#89958c]">
        —
      </span>
    );
  }

  return (
    <div className="min-h-screen bg-[#f1f8f1] text-[#254b35] md:flex">
      <aside className="hidden w-[230px] shrink-0 border-r border-[#e0eae0] bg-white md:flex md:flex-col">
        <div className="border-b border-[#edf1ed] px-6 py-7">
          <div className="mb-5 text-xl font-black tracking-tight text-[#24583a]">
            🌿 yumrush
          </div>
          <span className="rounded-full bg-[#e1f2e4] px-3 py-1.5 text-[11px] font-bold text-[#38734d]">
            SELLER CENTER
          </span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {menuItems.map((item) => {
            const active = item.href === "/seller/orders";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#dff1e2] text-[#245b39]"
                    : "text-[#617268] hover:bg-[#f1f7f1]"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#edf1ed] px-5 py-6 text-xs font-semibold text-[#58715f]">
          <Link href="/" className="block hover:text-[#1d6b3d]">
            ← Kembali ke Customer
          </Link>
          <p className="mt-7">Kemitraan & pilihan POV</p>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-[#e3ece3] bg-white px-4 py-4 sm:px-7">
          <div className="text-xs font-medium text-[#718078] sm:text-sm">
            Seller Center <span className="mx-2">/</span> Pesanan
          </div>
          <div className="flex items-center gap-2 text-xs sm:gap-3 sm:text-sm">
            <span className="rounded-full bg-[#f0f4f0] px-2.5 py-1 text-[#66746b]">
              Mode prototipe
            </span>
            <span className="font-bold text-[#315b40]">Roti Pagi</span>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Pesanan
            </h1>
            <Link
              href="/seller"
              className="text-sm font-semibold text-[#487253] hover:underline md:hidden"
            >
              ← Beranda Seller
            </Link>
          </div>

          <section className="overflow-hidden rounded-2xl border border-[#e4ebe4] bg-white shadow-sm">
            <div className="flex flex-wrap items-center gap-3 border-b border-[#edf1ed] p-4">
              <label className="text-xs font-bold text-[#53685a]">
                Kelompok status
              </label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="min-w-[190px] rounded-xl border border-[#dce5dc] bg-white px-3 py-3 text-sm outline-none focus:border-[#548363]"
              >
                <option value="Semua">Semua</option>
                <option value="Menunggu konfirmasi">Menunggu konfirmasi</option>
                <option value="Sedang diproses">Sedang diproses</option>
                <option value="Siap diambil / menunggu kurir">
                  Siap diambil / menunggu kurir
                </option>
                <option value="Selesai">Selesai</option>
                <option value="Dibatalkan">Dibatalkan</option>
              </select>
              <span className="text-xs text-[#879188]">
                {filteredOrders.length} pesanan
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left text-sm">
                <thead className="bg-[#f0f7f0] text-xs font-bold text-[#52695a]">
                  <tr>
                    <th className="px-4 py-4">Pesanan / Customer</th>
                    <th className="px-4 py-4">Produk</th>
                    <th className="px-4 py-4">Pembayaran</th>
                    <th className="px-4 py-4">Pengambilan</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-4 py-4">Aksi</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#edf1ed]">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="align-middle hover:bg-[#fbfdfb]">
                      <td className="px-4 py-5">
                        <p className="font-bold text-[#354c3b]">{order.id}</p>
                        <p className="mt-1 text-xs text-[#58695d]">
                          {order.customer}
                        </p>
                        <p className="mt-1 text-[11px] text-[#8a958c]">
                          {order.date}
                        </p>
                      </td>

                      <td className="px-4 py-5 font-medium text-[#56645a]">
                        {order.product}
                      </td>

                      <td className="px-4 py-5">
                        <p className="font-bold text-[#354c3b]">
                          {formatRupiah(order.payment)}
                        </p>
                        <p className="mt-1 text-xs text-[#65746a]">
                          {order.paymentMethod} · {order.paymentStatus}
                        </p>
                      </td>

                      <td className="px-4 py-5">
                        <p className="font-medium text-[#46594b]">
                          {order.pickup}
                        </p>
                        {order.pickup === "Delivery" && (
                          <p className="mt-1 text-xs text-[#7b887e]">
                            {order.courier}
                          </p>
                        )}
                      </td>

                      <td className="px-4 py-5">
                        <span
                          className={`inline-block max-w-[180px] rounded-full px-3 py-1.5 text-center text-[11px] font-bold ${getStatusStyle(order.status)}`}
                        >
                          {order.status}
                        </span>
                      </td>

                      <td className="w-[150px] space-y-2 px-4 py-3">
                        {renderActions(order)}
                      </td>
                    </tr>
                  ))}

                  {filteredOrders.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-12 text-center text-sm text-[#89958c]"
                      >
                        Belum ada pesanan dengan status ini.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-[#edf1ed] px-4 py-3 text-xs text-[#879188]">
              Menampilkan {filteredOrders.length} dari {orders.length} pesanan
            </div>
          </section>

          <p className="mt-4 text-xs text-[#7d8d80]">
            Yumrush Seller Center · Data simulasi. Perubahan status hanya
            tersimpan sementara selama halaman digunakan.
          </p>
        </div>
      </main>
    </div>
  );
}
