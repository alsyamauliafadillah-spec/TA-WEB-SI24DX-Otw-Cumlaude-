
"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const products = {
  "vegetable-bowl": {
    name: "Fresh Vegetable Bowl",
    store: "Green Kitchen",
    price: 18000,
    oldPrice: 30000,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000",
    description: "Aneka sayuran segar yang disajikan dalam satu mangkuk. Pilihan praktis dan lezat dengan harga lebih hemat.",
  },
  "bakery-box": {
    name: "Fresh Bakery Box",
    store: "Daily Bread",
    price: 15000,
    oldPrice: 25000,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000",
    description: "Pilihan roti segar dari Daily Bread dengan harga spesial melalui program penyelamatan makanan YumRush.",
  },
};

export default function DetailPage() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("product") || "vegetable-bowl";
  const product = products[productId as keyof typeof products] || products["vegetable-bowl"];

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  return (
    <main className="min-h-screen bg-[#f5f7f4] text-[#252525]">
      <header className="flex items-center justify-between border-b bg-white px-5 py-4 sm:px-8">
        <Link href="/" className="text-2xl font-extrabold text-[#16834a]">
          Yum<span className="text-[#ff914d]">Rush.</span>
        </Link>
        <Link href="/" className="text-sm font-semibold text-[#145c38]">
          ← Kembali
        </Link>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-8">
        <p className="text-xs text-gray-500">Beranda / Detail Makanan</p>

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full rounded-2xl object-cover"
          />

          <section>
            <span className="rounded-full bg-[#fff0e5] px-3 py-1 text-xs font-bold text-[#d87535]">
              PROMO FOOD RESCUE
            </span>

            <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              {product.store} · ⭐ {product.rating}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <p className="text-2xl font-extrabold text-[#16834a]">
                Rp{product.price.toLocaleString("id-ID")}
              </p>
              <p className="text-sm text-gray-400 line-through">
                Rp{product.oldPrice.toLocaleString("id-ID")}
              </p>
            </div>

            <div className="my-6 border-t" />

            <h2 className="font-bold">Deskripsi Produk</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {product.description}
            </p>

            <div className="mt-6 rounded-xl bg-[#edf6ee] p-4">
              <p className="text-sm font-bold text-[#145c38]">Informasi Penawaran</p>
              <p className="mt-2 text-xs leading-relaxed text-gray-600">
                Produk tersedia selama persediaan masih ada. Pastikan pesanan
                diambil sesuai informasi toko.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm font-bold">Jumlah Pesanan</p>
              <div className="flex items-center gap-4 rounded-full border bg-white px-3 py-2">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span className="min-w-4 text-center text-sm font-bold">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t pt-5">
              <div>
                <p className="text-xs text-gray-500">Total Harga</p>
                <p className="mt-1 text-xl font-extrabold text-[#145c38]">
                  Rp{(product.price * quantity).toLocaleString("id-ID")}
                </p>
              </div>
              <button
                onClick={() => setMessage(`${quantity} ${product.name} dipilih. Keranjang akan dihubungkan pada langkah berikutnya.`)}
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
