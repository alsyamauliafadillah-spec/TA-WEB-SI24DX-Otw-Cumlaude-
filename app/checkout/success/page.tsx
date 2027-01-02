
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type OrderItem = {
  id: string;
  name: string;
  store?: string;
  price: number;
  quantity: number;
  contents?: string;
};

type Order = {
  id: string;
  items: OrderItem[];
  orderMethod: string;
  payment: string;
  address?: string;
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
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("yumrush-last-order");

      if (saved) {
        const parsed: unknown = JSON.parse(saved);

        if (
          parsed &&
          typeof parsed === "object" &&
          "id" in parsed &&
          "items" in parsed &&
          Array.isArray(parsed.items)
        ) {
          setOrder(parsed as Order);
        }
      }
    } catch {
      setOrder(null);
    }

    setLoaded(true);
  }, []);

  const money = (value: number) =>
    `Rp${Number(value || 0).toLocaleString("id-ID")}`;

  const orderDate = order?.createdAt
    ? new Date(order.createdAt).toLocaleString("id-ID", {
        dateStyle: "long",
        timeStyle: "short",
      })
    : "-";

  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8faf7] p-6 text-[#194d32]">
        Memuat detail pesanan...
      </main>
    );
  }

  if (!order) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#f8faf7] p-6 text-center">
        <div className="text-5xl">📋</div>
        <h1 className="mt-5 text-xl font-bold text-[#194d32]">
          Pesanan tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Belum ada informasi pesanan yang tersimpan.
        </p>
        <Link
          href="/explore"
          className="mt-5 inline-block rounded-xl bg-[#145c38] px-6 py-3 font-bold text-white transition hover:bg-[#16834a]"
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
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#eaf5e9] text-4xl font-bold text-[#16834a]">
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

          <p className="mt-2 break-all text-xl font-extrabold tracking-wide text-[#194d32]">
            {order.id}
          </p>

          <p className="mt-3 inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-[#28563c]">
            {order.status}
          </p>

          <p className="mt-3 text-xs text-gray-500">
            {orderDate}
          </p>
        </div>

        <section className="mt-7">
          <h2 className="font-extrabold text-[#28563c]">
            Detail Pesanan
          </h2>

          <div className="mt-4 space-y-4">
            {order.items.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex justify-between gap-3 border-b border-gray-100 pb-3 last:border-0"
              >
                <div className="min-w-0">
                  <p className="font-bold">{item.name}</p>

                  <p className="mt-1 text-xs text-gray-500">
                    {item.store || "Toko Yumrush"} · {item.quantity} paket
                  </p>

                  {item.contents && (
                    <p className="mt-1 text-xs text-gray-400">
                      {item.contents}
                    </p>
                  )}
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
            Informasi Pesanan
          </h2>

          <div className="mt-3 space-y-3 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-gray-500">Metode pesanan</span>
              <span className="font-semibold">
                {order.orderMethod === "pickup" ? "Pick Up" : "Delivery"}
              </span>
            </div>

            {order.orderMethod === "delivery" && order.address && (
              <div>
                <p className="text-gray-500">Alamat pengantaran</p>
                <p className="mt-1 font-semibold">{order.address}</p>
              </div>
            )}

            <div className="flex justify-between gap-3">
              <span className="text-gray-500">Pembayaran</span>
              <span className="text-right font-semibold">
                {order.payment === "cod"
                  ? "Bayar di Tempat"
                  : "E-Wallet / QRIS"}
              </span>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-gray-100 p-4">
          <h2 className="font-extrabold text-[#28563c]">
            Rincian Pembayaran
          </h2>

          <div className="mt-3 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Harga makanan</span>
              <span>{money(order.subtotal)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Diskon</span>
              <span className="text-green-600">
                -{money(order.discount)}
              </span>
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
            className="rounded-xl bg-[#145c38] px-5 py-4 text-center text-sm font-bold text-white transition hover:bg-[#16834a]"
          >
            Lihat Pesanan Saya
          </Link>

          <Link
            href="/explore"
            className="rounded-xl border border-[#dce6dc] px-5 py-4 text-center text-sm font-bold text-[#28563c] transition hover:bg-[#f5f8f4]"
          >
            Kembali ke Jelajahi
          </Link>
        </div>
      </div>
    </main>
  );
}
