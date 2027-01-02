
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const categories = ["Semua", "Bakery", "Makanan", "Camilan"];

const stores = [
  {
    name: "Kopi Halaman",
    category: "Cafe",
    location: "Kedaton",
    image: "/assets/explore/101.webp",
    rating: "5,0",
    reviews: "1 ulasan",
  },
  {
    name: "Roti Pagi",
    category: "Bakery",
    location: "Teluk Betung",
    image: "/assets/explore/117.webp",
    rating: "4,5",
    reviews: "2 ulasan",
  },
  {
    name: "Dapur Kemiling",
    category: "Restaurant",
    location: "Kemiling",
    image: "/assets/explore/121.webp",
    rating: "5,0",
    reviews: "1 ulasan",
  },
  {
    name: "Manis Lab Sukarame",
    category: "Dessert",
    location: "Sukarame",
    image: "/assets/explore/123.webp",
    rating: null,
    reviews: "Belum ada ulasan",
  },
];

const foods = [
  {
    name: "Croissant Rescue Box",
    store: "Roti Pagi",
    category: "Bakery",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700",
    price: "Rp32.200",
  },
  {
    name: "Sushi Rescue Box",
    store: "Kopi Halaman",
    category: "Makanan",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700",
    price: "Lihat detail",
  },
];

function BottomNav() {
  const items = [
    { label: "Beranda", href: "/", icon: "⌂" },
    { label: "Jelajahi", href: "/explore", icon: "◎" },
    { label: "Favorit", href: "/favorites", icon: "♡" },
    { label: "Pesanan", href: "/orders", icon: "▢" },
    { label: "Profil", href: "/profile", icon: "♙" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#e8ece7] bg-white">
      <div className="mx-auto grid max-w-[520px] grid-cols-5 px-2 py-2">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center gap-1 rounded-xl py-1 text-[11px] font-semibold ${
              item.label === "Jelajahi"
                ? "text-[#145c38]"
                : "text-[#68716b]"
            }`}
          >
            <span
              className={`flex h-8 w-10 items-center justify-center rounded-full text-xl ${
                item.label === "Jelajahi" ? "bg-[#edf4ee]" : ""
              }`}
            >
              {item.icon}
            </span>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchSearch = `${food.name} ${food.store}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        category === "Semua" || food.category === category;

      return matchSearch && matchCategory;
    });
  }, [search, category]);

  const filteredStores = useMemo(() => {
    return stores.filter((store) =>
      `${store.name} ${store.category} ${store.location}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <main className="min-h-screen bg-white pb-28 text-[#252525]">
      <div className="mx-auto min-h-screen max-w-[1200px]">
        <header className="px-5 pt-5 sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-[27px] font-extrabold tracking-tight">
                Jelajahi
              </h1>
              <p className="mt-2 max-w-[260px] text-base leading-6 text-[#858585]">
                Temukan makanan di Bandar Lampung
              </p>
            </div>

            <Link href="/" className="flex items-center gap-1 pt-3">
              <span className="text-3xl font-black text-[#145c38]">
                🛒
              </span>
              <span className="text-xl font-extrabold text-[#145c38]">
                yum<span className="text-[#ff914d]">rush</span>
              </span>
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("Semua");
              }}
              className="rounded-2xl bg-[#edf4ee] px-4 py-3 text-sm font-bold text-[#28563c]"
            >
              Restoran Terdekat
            </button>

            <Link
              href="/cart"
              className="rounded-2xl bg-[#edf4ee] px-5 py-3 text-sm font-bold text-[#28563c]"
            >
              Keranjang
            </Link>
          </div>

          <div className="mt-4">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari restoran atau menu..."
              className="h-14 w-full rounded-2xl border border-[#e5e5e5] bg-white px-5 text-base outline-none placeholder:text-[#aaa] focus:border-[#145c38]"
            />
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-5 py-3 text-sm font-bold ${
                  category === item
                    ? "bg-[#145c38] text-white"
                    : "bg-[#f3f5f1] text-[#747b75]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </header>

        <section className="mt-7 px-5 sm:px-8">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-extrabold">
              Restoran &amp; Bakery
            </h2>
            <span className="text-xs font-medium text-[#858585]">
              {filteredStores.length} toko
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {filteredStores.map((store) => (
              <Link
                key={store.name}
                href="/detail"
                className="group min-w-0 overflow-hidden rounded-[22px] bg-[#f3f6f1] transition-shadow hover:shadow-md"
              >
                <div className="aspect-[1.35/1] overflow-hidden bg-[#e9eee7]">
                  <img
                    src={store.image}
                    alt={store.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-3 sm:p-4">
                  <h3 className="truncate text-sm font-extrabold sm:text-base">
                    {store.name}
                  </h3>

                  <p className="mt-1 truncate text-xs text-[#858585] sm:text-sm">
                    {store.category} · {store.location}
                  </p>

                  <p className="mt-2 text-xs font-bold text-[#145c38] sm:text-sm">
                    {store.rating ? (
                      <>
                        <span className="text-[#a94b24]">★</span>{" "}
                        {store.rating}
                        <span className="font-normal text-[#858585]">
                          {" "}
                          ({store.reviews})
                        </span>
                      </>
                    ) : (
                      <span className="font-medium text-[#858585]">
                        {store.reviews}
                      </span>
                    )}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {filteredStores.length === 0 && (
            <p className="py-8 text-center text-sm text-[#858585]">
              Restoran tidak ditemukan.
            </p>
          )}
        </section>

        <section className="mt-7 px-5 sm:px-8">
          <h2 className="text-base font-extrabold">
            Menu di Bandar Lampung
          </h2>

          <p className="mt-2 text-sm text-[#858585]">
            34 produk di katalog
          </p>

          <p className="mt-1 text-sm text-[#858585]">
            Katalog demo · stok dan jadwal simulasi.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredFoods.map((food) => (
              <Link
                key={food.name}
                href="/detail"
                className="min-w-0 overflow-hidden rounded-[22px] bg-[#f5f6f2]"
              >
                <div className="aspect-square overflow-hidden bg-[#edf0e9]">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-3">
                  <h3 className="truncate text-sm font-bold">
                    {food.name}
                  </h3>

                  <p className="mt-1 truncate text-xs text-[#858585]">
                    {food.store}
                  </p>

                  <p className="mt-2 text-sm font-extrabold text-[#145c38]">
                    {food.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {filteredFoods.length === 0 && (
            <p className="py-10 text-center text-sm text-[#858585]">
              Menu tidak ditemukan.
            </p>
          )}
        </section>
      </div>

      <BottomNav />
    </main>
  );
}
