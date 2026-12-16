
"use client";

import Link from "next/link";

const orders = [
  {
    id: "YR-1001",
    name: "Mixed Rescue Meals",
    store: "Riwayat Pesanan Yumrush",
    price: "Rp336.000",
  },
  {
    id: "YR-1002",
    name: "Croissant Rescue Box",
    store: "Roti Pagi Teluk Betung",
    price: "Rp32.000",
  },
  {
    id: "YR-1003",
    name: "Sushi Surprise Box",
    store: "Dapur Kemiling",
    price: "Rp91.080",
  },
  {
    id: "YR-1004",
    name: "Tea & Pastry Pair",
    store: "Kopi Halaman",
    price: "Rp28.000",
  },
];

export default function OrdersPage() {
  return (
    <main className="min-h-screen bg-[#fffaf5] pb-28">
      <div className="mx-auto max-w-3xl">
        <header className="flex items-center gap-4 border-b border-[#eee5dc] bg-white px-6 py-5">
          <Link href="/profile" className="text-2xl text-[#185438]">
            ←
          </Link>
          <h1 className="text-xl font-bold text-[#185438]">
            Pesanan Saya
          </h1>
        </header>

        <div className="px-5 py-6">
          <h2 className="mb-4 font-bold text-[#185438]">
            Pesanan Aktif
          </h2>

          <div className="rounded-3xl bg-[#f2f5f0] px-5 py-8 text-center">
            <p className="text-sm font-medium text-[#777]">
              Tidak ada pesanan pada bagian ini.
            </p>
          </div>

          <h2 className="mb-4 mt-8 font-bold text-[#185438]">
            Riwayat Pesanan
          </h2>

          <div className="space-y-4">
            {orders.map((order) => (
              <Link
                key={order.id}
                href={`/orders/detail?order=${order.id}`}
                className="block rounded-3xl border border-[#eee5dc] bg-white p-5 shadow-sm transition hover:border-[#e9a16d]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-[#292929]">
                      {order.name}
                    </h3>
                    <p className="mt-1 text-[#777]">
                      {order.store}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-semibold text-[#185438]">
                    Pesanan Selesai
                  </span>
                </div>

                <p className="mt-4 text-lg font-bold text-[#a94e21]">
                  {order.price}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-[#eee5dc] bg-white">
          <div className="mx-auto grid max-w-3xl grid-cols-5 py-3 text-center text-xs">
            <Link href="/" className="text-[#777]">⌂<br />Beranda</Link>
            <Link href="/explore" className="text-[#777]">◎<br />Jelajahi</Link>
            <Link href="/favorites" className="text-[#777]">♡<br />Favorit</Link>
            <Link href="/orders" className="font-bold text-[#185438]">▣<br />Pesanan</Link>
            <Link href="/profile" className="text-[#777]">♙<br />Profil</Link>
          </div>
        </nav>
      </div>
    </main>
  );
}
