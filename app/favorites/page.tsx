
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Favorite = {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  discount: string;
  store: string;
};

const initialFavorites: Favorite[] = [
  {
    id: "croissant",
    name: "Croissant Rescue Box",
    price: 32200,
    oldPrice: 64400,
    discount: "50% OFF",
    store: "Roti Pagi",
  },
  {
    id: "tea-pastry",
    name: "Tea & Pastry Pair · Surprise Bundle",
    price: 47840,
    oldPrice: 73600,
    discount: "35% OFF",
    store: "Kopi Halaman",
  },
];

function formatPrice(price: number) {
  return "Rp" + price.toLocaleString("id-ID");
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>(initialFavorites);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("yumrush-favorites");

    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch {
        setFavorites(initialFavorites);
      }
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("yumrush-favorites", JSON.stringify(favorites));
    }
  }, [favorites, loaded]);

  function removeFavorite(id: string) {
    setFavorites((current) => current.filter((item) => item.id !== id));
  }

  return (
    <main className="min-h-screen bg-[#fffaf5] pb-28">
      <div className="mx-auto max-w-3xl">
        <header className="flex items-center gap-4 border-b border-[#eee5dc] bg-white px-5 py-5">
          <Link href="/profile" className="text-2xl text-[#185438]">
            ←
          </Link>
          <h1 className="text-xl font-bold text-[#185438]">Favorit</h1>
        </header>

        <div className="space-y-5 px-5 py-6">
          {favorites.length === 0 ? (
            <div className="rounded-3xl bg-white px-5 py-16 text-center shadow-sm">
              <div className="mb-3 text-5xl">♡</div>
              <h2 className="font-bold text-[#292929]">
                Belum ada menu favorit
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Menu yang kamu sukai akan muncul di sini.
              </p>
              <Link
                href="/explore"
                className="mt-5 inline-block rounded-xl bg-[#185438] px-6 py-3 font-semibold text-white"
              >
                Jelajahi Menu
              </Link>
            </div>
          ) : (
            favorites.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-3xl border border-[#eee5dc] bg-white shadow-sm"
              >
                <div className="relative flex h-48 items-center justify-center bg-[#f0e8dc]">
                  <span className="text-6xl">
                    {item.id === "croissant" ? "🥐" : "🍵"}
                  </span>

                  <button
                    onClick={() => removeFavorite(item.id)}
                    aria-label={`Hapus ${item.name} dari favorit`}
                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl text-[#a94e21] shadow"
                  >
                    ♥
                  </button>
                </div>

                <div className="p-4">
                  <h2 className="font-bold text-[#292929]">
                    {item.name}
                  </h2>

                  <p className="mt-2 text-lg font-bold text-[#185438]">
                    {formatPrice(item.price)}
                    <span className="text-sm font-normal text-gray-500">
                      {" "} /paket
                    </span>
                  </p>

                  <div className="mt-1 flex items-center gap-2 text-sm">
                    <span className="text-gray-400 line-through">
                      {formatPrice(item.oldPrice)}
                    </span>
                    <span className="rounded bg-red-50 px-2 py-1 text-xs font-semibold text-red-600">
                      {item.discount}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-gray-500">
                    Toko: {item.store}
                  </p>

                  <p className="mt-2 text-sm font-semibold text-[#185438]">
                    ★ 5,0 <span className="font-normal text-gray-500">(1 ulasan)</span>
                  </p>
                </div>
              </article>
            ))
          )}
        </div>

        <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-[#eee5dc] bg-white">
          <div className="mx-auto grid max-w-3xl grid-cols-5 py-3 text-center text-xs">
            <Link href="/" className="text-[#777]">⌂<br />Beranda</Link>
            <Link href="/explore" className="text-[#777]">◎<br />Jelajahi</Link>
            <Link href="/favorites" className="font-bold text-[#185438]">♡<br />Favorit</Link>
            <Link href="/orders" className="text-[#777]">▣<br />Pesanan</Link>
            <Link href="/profile" className="text-[#777]">♙<br />Profil</Link>
          </div>
        </nav>
      </div>
    </main>
  );
}
