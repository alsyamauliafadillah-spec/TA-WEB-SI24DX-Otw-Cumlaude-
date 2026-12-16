
"use client";

import { useState } from "react";
import Link from "next/link";

export default function DetailPage() {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const price = 18000;

  return (
    <main className="min-h-screen bg-[#f5f7f4] text-[#252525]">
      <header className="flex items-center justify-between border-b bg-white px-5 py-4 sm:px-8">
        <Link href="/" className="text-2xl font-extrabold text-[#16834a]">
          Yum<span className="text-[#ff914d]">Rush.</span>
        </Link>
        <Link href="/explore" className="text-sm font-semibold text-[#145c38]">
          ← Kembali
        </Link>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-8">
        <p className="text-xs text-gray-500">
          Beranda / Jelajahi / Detail Makanan
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl bg-white">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000"
              alt="Fresh Vegetable Bowl"
              className="aspect-square w-full object-cover"
            />
          </div>

          <section className="flex flex-col">
            <span className="w-fit rounded-full bg-[#fff0e5] px-3 py-1 text-xs font-bold text-[#d87535]">
              PROMO FOOD RESCUE
            </span>

            <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Fresh Vegetable Bowl
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Green Kitchen · ⭐ 4.9
            </p>

            <div className="mt-5 flex items-center gap-3">
              <p className="text-2xl font-extrabold text-[#16834a]">
                Rp18.000
              </p>
              <p className="text-sm text-gray-400 line-through">
                Rp30.000
              </p>
              <span className="rounded-md bg-[#ff914d] px-2 py-1 text-xs font-bold text-white">
                -40%
              </span>
            </div>

            <div className="my-6 border-t border-gray-200" />

            <h2 className="text-base font-bold">Deskripsi Produk</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Fresh Vegetable Bowl berisi aneka sayuran segar yang
              disajikan dalam satu mangkuk. Pilihan makanan praktis
              dan lezat dengan harga lebih hemat melalui program
              penyelamatan makanan YumRush.
            </p>

            <div className="mt-6 rounded-xl bg-[#edf6ee] p-4">
              <p className="text-sm font-bold text-[#145c38]">
                Informasi Penawaran
              </p>
              <p className="mt-2 text-xs leading-relaxed text-gray-600">
                Produk tersedia selama persediaan masih ada.
                Pastikan pesanan diambil sesuai informasi toko.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm font-bold">Jumlah Pesanan</p>
              <div className="flex items-center gap-4 rounded-full border bg-white px-3 py-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2 font-bold text-[#145c38]"
                >
                  −
                </button>
                <span className="min-w-4 text-center text-sm font-bold">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-2 font-bold text-[#145c38]"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t pt-5">
              <div>
                <p className="text-xs text-gray-500">Total Harga</p>
                <p className="mt-1 text-xl font-extrabold text-[#145c38]">
                  Rp{(price * quantity).toLocaleString("id-ID")}
                </p>
              </div>

              <button
                onClick={() =>
                  setMessage(`${quantity} produk berhasil ditambahkan (simulasi).`)
                }
                className="rounded-xl bg-[#145c38] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#16834a]"
              >
                + Keranjang
              </button>
            </div>

            {message && (
              <p role="status" className="mt-4 rounded-lg bg-[#edf6ee] p-3 text-sm text-[#145c38]">
                {message}
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
