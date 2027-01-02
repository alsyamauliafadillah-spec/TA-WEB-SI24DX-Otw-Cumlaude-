
"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const orderData: Record<
  string,
  {
    name: string;
    store: string;
    price: string;
    status: string;
  }
> = {
  "YR-1001": {
    name: "Mixed Rescue Meals",
    store: "Riwayat Pesanan Yumrush",
    price: "Rp336.000",
    status: "Pesanan Selesai",
  },
  "YR-1002": {
    name: "Croissant Rescue Box",
    store: "Roti Pagi Teluk Betung",
    price: "Rp32.000",
    status: "Pesanan Selesai",
  },
  "YR-1003": {
    name: "Sushi Surprise Box",
    store: "Dapur Kemiling",
    price: "Rp91.080",
    status: "Pesanan Selesai",
  },
  "YR-1004": {
    name: "Tea & Pastry Pair",
    store: "Kopi Halaman",
    price: "Rp28.000",
    status: "Pesanan Selesai",
  },
};

function OrderDetailContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order") || "YR-1001";
  const order = orderData[orderId] || orderData["YR-1001"];

  return (
    <main className="min-h-screen bg-[#fffaf5]">
      <header className="flex items-center gap-4 border-b bg-white px-5 py-5">
        <Link href="/orders" className="text-2xl text-[#185438]">
          ←
        </Link>
        <h1 className="text-xl font-bold text-[#185438]">
          Detail Pesanan
        </h1>
      </header>

      <div className="mx-auto max-w-2xl space-y-5 px-5 py-6">
        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Nomor Pesanan</p>
          <h2 className="mt-1 text-lg font-bold text-[#185438]">
            {orderId}
          </h2>

          <div className="mt-4 inline-block rounded-full bg-[#edf5ef] px-4 py-2 text-sm font-semibold text-[#185438]">
            {order.status}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-bold text-[#185438]">
            Informasi Pesanan
          </h2>

          <p className="font-semibold text-gray-800">{order.name}</p>
          <p className="mt-1 text-sm text-gray-500">{order.store}</p>

          <div className="mt-5 flex justify-between border-t pt-4">
            <span className="text-gray-600">Total Pembayaran</span>
            <strong className="text-[#a94e21]">{order.price}</strong>
          </div>
        </section>

        <Link
          href="/orders"
          className="block rounded-xl bg-[#185438] py-4 text-center font-semibold text-white"
        >
          Kembali ke Pesanan
        </Link>
      </div>
    </main>
  );
}

export default function OrderDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fffaf5] p-6">
          Memuat detail pesanan...
        </main>
      }
    >
      <OrderDetailContent />
    </Suspense>
  );
}
