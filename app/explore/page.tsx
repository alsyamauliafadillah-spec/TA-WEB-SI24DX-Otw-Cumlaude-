
"use client";

import { useState } from "react";
import Link from "next/link";

const foods = [
  { name: "Fresh Vegetable Bowl", store: "Green Kitchen", price: "Rp18.000", old: "Rp30.000", category: "Makanan", rating: "4.9", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700" },
  { name: "Fresh Bakery Box", store: "Daily Bread", price: "Rp15.000", old: "Rp25.000", category: "Bakery", rating: "4.8", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700" },
  { name: "Fresh Sushi Box", store: "Sushi House", price: "Rp22.000", old: "Rp35.000", category: "Makanan", rating: "4.9", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700" },
  { name: "Fruit Dessert", store: "Sweet Corner", price: "Rp12.000", old: "Rp20.000", category: "Dessert", rating: "4.8", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700" },
  { name: "Chocolate Croissant", store: "Daily Bread", price: "Rp13.000", old: "Rp22.000", category: "Bakery", rating: "4.7", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700" },
  { name: "Chicken Rice Bowl", store: "Daily Meal", price: "Rp20.000", old: "Rp32.000", category: "Makanan", rating: "4.8", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700" },
];

const categories = ["Semua", "Makanan", "Bakery", "Dessert"];

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [sort, setSort] = useState("Rekomendasi");

  const filtered = foods
    .filter((food) => {
      const matchSearch = `${food.name} ${food.store}`.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "Semua" || food.category === category;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      if (sort === "Nama A-Z") return a.name.localeCompare(b.name);
      if (sort === "Rating tertinggi") return Number(b.rating) - Number(a.rating);
      return 0;
    });

  return (
    <main className="min-h-screen bg-[#f5f7f4] text-[#252525]">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-white px-5 py-4 sm:px-8">
        <Link href="/" className="text-2xl font-extrabold text-[#16834a]">
          Yum<span className="text-[#ff914d]">Rush.</span>
        </Link>
        <div className="flex gap-2">
          <Link href="/login" className="rounded-full border px-4 py-2 text-xs font-semibold">Masuk</Link>
          <Link href="/register" className="rounded-full bg-[#16834a] px-4 py-2 text-xs font-bold text-white">Daftar</Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-8 lg:px-10">
        <Link href="/" className="text-xs font-semibold text-[#16834a]">← Kembali ke Beranda</Link>

        <div className="mt-5">
          <p className="text-xs font-bold tracking-widest text-[#ff914d]">TEMUKAN MAKANAN FAVORITMU</p>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">Jelajahi Makanan</h1>
          <p className="mt-2 text-sm text-gray-500">Cari makanan berkualitas dengan harga spesial di sekitarmu.</p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama makanan atau toko..."
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#16834a]"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none"
          >
            <option>Rekomendasi</option>
            <option>Nama A-Z</option>
            <option>Rating tertinggi</option>
          </select>
        </div>

        <section className="mt-6">
          <h2 className="text-sm font-bold">Kategori</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-5 py-2.5 text-xs font-semibold ${
                  category === item
                    ? "border-[#145c38] bg-[#145c38] text-white"
                    : "border-gray-200 bg-white text-gray-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-extrabold">Semua Penawaran</h2>
            <p className="text-xs text-gray-500">{filtered.length} makanan ditemukan</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {filtered.map((food) => (
              <article key={food.name} className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-md">
                <div className="relative aspect-[4/3] bg-gray-100 bg-cover bg-center" style={{ backgroundImage: `url("${food.image}")` }}>
                  <span className="absolute left-2 top-2 rounded-md bg-[#ff914d] px-2 py-1 text-[10px] font-bold text-white">Promo</span>
                </div>
                <div className="p-3">
                  <p className="truncate text-sm font-bold">{food.name}</p>
                  <p className="mt-1 truncate text-xs text-gray-500">{food.store} · ⭐ {food.rating}</p>
                  <p className="mt-3 text-sm font-extrabold text-[#16834a]">{food.price}</p>
                  <p className="text-[10px] text-gray-400 line-through">{food.old}</p>
                  <button
                    onClick={() => alert("Detail makanan akan dibuat pada halaman berikutnya.")}
                    className="mt-3 w-full rounded-lg bg-[#145c38] py-2.5 text-xs font-bold text-white hover:bg-[#16834a]"
                  >
                    Lihat Detail
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-xl bg-white py-14 text-center text-sm text-gray-500">
              Makanan tidak ditemukan. Coba kata kunci lain.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
