
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Order = {
  id: string;
  items: {
    id: string;
    name: string;
    store: string;
    price: number;
    quantity: number;
    contents: string;
  }[];
  orderMethod: string;
  payment: string;
  subtotal: number;
  discount: number;
  serviceFee: number;
  deliveryFee: number;
  total: number;
  status: string;
  createdAt: string;
};

export default function SuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("yumrush-last-order");
      if (saved) setOrder(JSON.parse(saved));
    } catch {
      setOrder(null);
    }
  }, []);

  const money = (value: number) =>
    `Rp${value.toLocaleString("id-ID")}`;

  if (!order) {
    return (
      <main className="min-h-screen bg-[#f8faf7] p-6 text-center">
        <h1 className="text-xl font-bold text-[#194d32]">
          Pesanan tidak ditemukan
        </h1>
        <Link
          href="/explore"
          className="mt-5 inline-block rounded-xl bg-[#145c38] px-6 py-3 font-bold text-white"
        >
          Kembali ke Jelajahi
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8faf7] px-4 py-8 text-[#252b25]">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-5 shadow-sm sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#eaf5e9] text-4xl">
            ✓
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-[#194d32]">
            Pesanan Berhasil!
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Pesananmu sudah tercatat di Yumrush.
          </p>
        </div>

        <div className="mt-7 rounded-2xl bg-[#f2f7f1] p-5 text-center">
          <p className="text-xs font-semibold text-gray-500">
            KODE PESANAN
          </p>
          <p className="mt-2 text-xl font-extrabold tracking-wide text-[#194d32]">
            {order.id}
          </p>
          <p className="mt-3 inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-[#28563c]">
            {order.status}
          </p>
        </div>

        <section className="mt-7">
          <h2 className="font-extrabold text-[#28563c]">
            Detail Pesanan
          </h2>
          <div className="mt-4 space-y-4">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-3 border-b border-gray-100 pb-3"
              >
                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.store} · {item.quantity} paket
                  </p>
                </div>
                <p className="shrink-0 text-sm font-bold">
                  {money(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-gray-100 p-4">
          <h2 className="font-extrabold text-[#28563c]">
            Informasi Pembayaran
          </h2>
          <div className="mt-3 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Metode pesanan</span>
              <span className="font-semibold">
                {order.orderMethod === "pickup" ? "Pick Up" : "Delivery"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Pembayaran</span>
              <span className="font-semibold">
                {order.payment === "cod" ? "Bayar di Tempat" : "E-Wallet / QRIS"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Harga makanan</span>
              <span>{money(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Diskon</span>
              <span>-{money(order.discount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Biaya layanan</span>
              <span>{money(order.serviceFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Biaya pengiriman</span>
              <span>{money(order.deliveryFee)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-3 text-base font-extrabold">
              <span>Total</span>
              <span className="text-[#a4512e]">
                {money(order.total)}
              </span>
            </div>
          </div>
        </section>

        <p className="mt-5 text-center text-xs leading-relaxed text-gray-500">
          Simpan kode pesananmu untuk memudahkan pengecekan transaksi.
          Ini merupakan simulasi pemesanan untuk prototipe Yumrush.
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <Link
            href="/orders"
            className="rounded-xl bg-[#145c38] px-5 py-4 text-center text-sm font-bold text-white"
          >
            Lihat Pesanan Saya
          </Link>
          <Link
            href="/explore"
            className="rounded-xl border border-[#dce6dc] px-5 py-4 text-center text-sm font-bold text-[#28563c]"
          >
            Kembali ke Jelajahi
          </Link>
        </div>
      </div>
    </main>
  );
}
