
"use client";

import { useState } from "react";

const categories = ["Semua", "Makanan", "Minuman", "Bakery", "Rescue Food"];

const foods = [
  {
    name: "Fresh Vegetable Bowl",
    store: "Green Kitchen",
    price: "Rp18.000",
    oldPrice: "Rp30.000",
    discount: "40%",
    rating: "4.9",
    category: "Makanan",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
  },
  {
    name: "Fresh Bakery Box",
    store: "Daily Bread",
    price: "Rp15.000",
    oldPrice: "Rp25.000",
    discount: "40%",
    rating: "4.8",
    category: "Bakery",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700",
  },
];

export default function Home() {
  const [category, setCategory] = useState("Semua");
  const [activeTab, setActiveTab] = useState("Home");
  const [search, setSearch] = useState("");

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = `${food.name} ${food.store}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === "Semua" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-[#252525]">
      <div className="mx-auto min-h-screen max-w-[480px] bg-white pb-24 shadow-sm">
        <header className="px-5 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#16834a]">
                Yum<span className="text-[#ff914d]">Rush.</span>
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Save food, save money!
              </p>
            </div>
            <button
              aria-label="Notifikasi"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-50 text-xl"
            >
              ♡
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Lokasi pengiriman</p>
              <button className="mt-1 flex items-center gap-2 text-sm font-bold">
                <span className="text-[#16834a]">●</span>
                Bandar Lampung
                <span className="text-[#16834a]">⌄</span>
              </button>
            </div>
            <div className="rounded-full bg-[#eaf5ed] px-3 py-2 text-xs font-semibold text-[#16834a]">
              📍 Ubah lokasi
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-[#f8f9f7] px-4 py-3">
            <span className="text-gray-400">⌕</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari makanan atau toko..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </header>

        <section className="px-5 pt-6">
          <div className="relative overflow-hidden rounded-2xl bg-[#16834a] p-5 text-white">
            <div className="relative z-10 max-w-[65%]">
              <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold">
                FOOD RESCUE
              </span>
              <h2 className="mt-4 text-2xl font-extrabold leading-tight">
                Makanan baik,
                <br />
                jangan sampai
                <br />
                terbuang!
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/85">
                Nikmati makanan favorit dengan harga lebih hemat.
              </p>
              <button className="mt-4 rounded-full bg-[#ff914d] px-4 py-2 text-xs font-bold text-white">
                Jelajahi sekarang →
              </button>
            </div>
            <div className="absolute -right-5 -bottom-5 flex h-40 w-40 items-center justify-center rounded-full bg-white/10 text-7xl">
              🥗
            </div>
          </div>
        </section>

        <section className="px-5 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold">Voucher untuk kamu</h2>
              <p className="mt-1 text-xs text-gray-500">
                Hemat lebih banyak setiap pesanan
              </p>
            </div>
            <button className="text-xs font-semibold text-[#16834a]">
              Lihat semua →
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl border border-dashed border-[#ff914d] bg-[#fff7f0] p-4">
            <div>
              <p className="text-xs font-semibold text-[#ff914d]">
                SPECIAL OFFER
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-[#252525]">
                DISKON 20%
              </h3>
              <p className="mt-1 text-[11px] text-gray-500">
                Untuk pesanan pilihan
              </p>
            </div>
            <div className="rounded-lg bg-[#ff914d] px-4 py-2 text-xs font-bold text-white">
              PAKAI
            </div>
          </div>
        </section>

        <section className="px-5 pt-6">
          <div className="rounded-xl bg-[#f0f8f1] p-4">
            <h2 className="font-bold text-[#16834a]">
              🌱 Dampak baik YumRush
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Setiap pembelian ikut membantu mengurangi food waste.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white p-3">
                <p className="text-xl font-extrabold text-[#16834a]">1.250</p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Porsi makanan terselamatkan
                </p>
              </div>
              <div className="rounded-lg bg-white p-3">
                <p className="text-xl font-extrabold text-[#16834a]">85</p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Mitra bergabung
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="font-bold">Kategori pilihan</h2>
            <span className="text-xs text-[#16834a]">Lihat semua →</span>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
                  category === item
                    ? "bg-[#16834a] text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="px-5 pt-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold">Rekomendasi untukmu</h2>
              <p className="mt-1 text-xs text-gray-500">
                Pilihan makanan hemat hari ini
              </p>
            </div>
            <button className="text-xs font-semibold text-[#16834a]">
              Lihat semua →
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {filteredFoods.map((food) => (
              <button
                key={food.name}
                className="overflow-hidden rounded-xl border border-gray-100 text-left"
              >
                <div
                  className="relative h-32 bg-cover bg-center"
                  style={{ backgroundImage: `url("${food.image}")` }}
                >
                  <span className="absolute left-2 top-2 rounded-md bg-[#ff914d] px-2 py-1 text-[10px] font-bold text-white">
                    -{food.discount}
                  </span>
                </div>
                <div className="p-3">
                  <p className="truncate text-sm font-bold">{food.name}</p>
                  <p className="mt-1 text-[10px] text-gray-500">
                    {food.store} · ⭐ {food.rating}
                  </p>
                  <p className="mt-2 text-sm font-extrabold text-[#16834a]">
                    {food.price}
                  </p>
                  <p className="text-[10px] text-gray-400 line-through">
                    {food.oldPrice}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {filteredFoods.length === 0 && (
            <div className="py-10 text-center">
              <p className="text-3xl">🔎</p>
              <p className="mt-3 text-sm font-semibold text-gray-600">
                Makanan tidak ditemukan
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Coba kata kunci atau kategori lainnya.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("Semua");
                }}
                className="mt-4 rounded-full bg-[#16834a] px-5 py-2 text-xs font-bold text-white"
              >
                Reset pencarian
              </button>
            </div>
          )}
        </section>

        <nav className="fixed bottom-0 left-1/2 z-20 flex w-full max-w-[480px] -translate-x-1/2 justify-around border-t border-gray-100 bg-white px-3 py-3">
          {[
            ["Home", "⌂"],
            ["Explore", "⌕"],
            ["Pesanan", "▤"],
            ["Favorit", "♡"],
            ["Profil", "♙"],
          ].map(([name, icon]) => (
            <button
              key={name}
              onClick={() => setActiveTab(name)}
              className={`flex flex-col items-center gap-1 text-[10px] ${
                activeTab === name
                  ? "font-bold text-[#16834a]"
                  : "text-gray-400"
              }`}
            >
              <span className="text-xl">{icon}</span>
              {name}
            </button>
          ))}
        </nav>
      </div>
    </main>
  );
}
