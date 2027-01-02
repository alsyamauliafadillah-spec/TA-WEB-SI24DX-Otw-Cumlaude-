
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type CartItem = {
  id: string;
  name: string;
  store: string;
  price: number;
  quantity: number;
  contents: string;
  image: string;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("yumrush-cart");

      if (savedCart) {
        const parsedCart: unknown = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          const validCart = parsedCart.filter(
            (item): item is CartItem =>
              item &&
              typeof item.id === "string" &&
              typeof item.name === "string" &&
              typeof item.store === "string" &&
              typeof item.price === "number" &&
              typeof item.quantity === "number" &&
              typeof item.contents === "string" &&
              typeof item.image === "string"
          );

          setCart(validCart);
        }
      }
    } catch {
      setCart([]);
    }

    setLoaded(true);
  }, []);

  const removeItem = (id: string) => {
    const updatedCart = cart.filter((item) => item.id !== id);

    setCart(updatedCart);

    try {
      localStorage.setItem("yumrush-cart", JSON.stringify(updatedCart));
    } catch {
      // Keranjang tetap diperbarui di tampilan.
    }
  };

  const formatPrice = (price: number) =>
    `Rp${price.toLocaleString("id-ID")}`;

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#f8faf7] p-6 text-[#28563c]">
        Memuat keranjang...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8faf7] text-[#252b25]">
      <div className="mx-auto min-h-screen w-full max-w-6xl bg-white">
        <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-gray-100 bg-white px-5 py-5 sm:px-8">
          <Link
            href="/explore"
            aria-label="Kembali ke Jelajahi"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e5eae5] text-2xl text-[#194d32] transition hover:bg-[#f0f7f1]"
          >
            ←
          </Link>

          <div>
            <h1 className="text-xl font-extrabold text-[#194d32] sm:text-2xl">
              Keranjang
            </h1>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Periksa kembali paket makanan pilihanmu.
            </p>
          </div>
        </header>

        <section className="px-5 py-6 sm:px-8 sm:py-8">
          <div className="mb-6 rounded-2xl bg-[#f1f7ef] p-4">
            <p className="text-sm leading-relaxed text-[#41634a]">
              Setiap paket dipesan terpisah. Harga dan stok dicek kembali
              saat checkout.
            </p>
          </div>

          {cart.length > 0 ? (
            <div className="space-y-5">
              {cart.map((item) => (
                <article
                  key={item.id}
                  className="rounded-3xl border border-[#e8eee8] bg-white p-4 shadow-sm sm:p-6"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className="flex h-24 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#f3f6ef] text-4xl sm:h-28 sm:w-28">
                      {item.image.startsWith("http") ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        item.image || "🥐"
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#78917d]">
                        {item.quantity} × Paket makanan
                      </p>

                      <h2 className="mt-1 text-lg font-extrabold text-[#28563c]">
                        {item.name}
                      </h2>

                      <p className="mt-1 text-sm font-medium text-gray-500">
                        {item.store}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#666]">
                        {item.contents}
                      </p>

                      <p className="mt-4 text-lg font-extrabold text-[#194d32]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
                    <Link
                      href={`/checkout?product=${encodeURIComponent(item.id)}`}
                      className="rounded-xl bg-[#145c38] px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-[#16834a]"
                    >
                      Checkout Paket
                    </Link>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="rounded-xl border border-[#eadbd3] px-6 py-3 text-sm font-bold text-[#a45b40] transition hover:bg-[#fff8f4]"
                    >
                      Hapus
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mx-auto rounded-3xl border border-[#e8eee8] px-5 py-12 text-center sm:max-w-[600px]">
              <div className="text-5xl">🛒</div>

              <h2 className="mt-5 text-xl font-extrabold text-[#28563c]">
                Keranjang masih kosong
              </h2>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
                Belum ada paket makanan yang kamu pilih. Yuk, temukan
                makanan favoritmu di halaman Jelajahi.
              </p>

              <Link
                href="/explore"
                className="mt-6 inline-block rounded-xl bg-[#145c38] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#16834a]"
              >
                Jelajahi Makanan
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
