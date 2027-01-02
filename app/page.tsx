
"use client";

import Link from "next/link";

const categories = [
  "Semua", "Bakery", "Makanan", "Camilan", "Minuman", "Jepang",
  "Korea", "Western", "Pizza", "Burger", "Pasta", "Dessert",
];

const foods = [
  { name: "Pizza", image: "101.webp" },
  { name: "Mushroom Pizza", image: "102.webp" },
  { name: "Pizza Special", image: "103.webp" },
  { name: "Pizza Veggie", image: "104.webp" },
  { name: "Mini Pizza", image: "105.webp" },
  { name: "Burger", image: "106.webp" },
  { name: "Beef Burger", image: "107.webp" },
  { name: "Chicken Burger", image: "108.webp" },
  { name: "Sandwich", image: "109.webp" },
  { name: "Sandwich Box", image: "110.webp" },
  { name: "Sushi", image: "111.webp" },
  { name: "Sushi Roll", image: "112.webp" },
  { name: "Rice Bowl", image: "113.webp" },
  { name: "Food Box", image: "114.webp" },
  { name: "Pasta", image: "115.webp" },
  { name: "Spaghetti", image: "117.webp" },
  { name: "Macaroni", image: "118.webp" },
  { name: "Lasagna", image: "119.webp" },
  { name: "Dessert", image: "120.webp" },
  { name: "Cake", image: "121.webp" },
  { name: "Tiramisu", image: "122.webp" },
  { name: "Chocolate Cake", image: "123.webp" },
];

const popularFoods = [
  {
    name: "Sushi Surprise Box",
    seller: "Kopi Halaman",
    image: "111.webp",
    price: 25000,
    originalPrice: 50000,
    discount: "50%",
    rating: "4.9",
    reviews: "128 ulasan",
    badge: "Terlaris",
  },
  {
    name: "Tea & Pastry Pair",
    seller: "Roti Pagi",
    image: "117.webp",
    price: 23500,
    originalPrice: 47000,
    discount: "50%",
    rating: "4.8",
    reviews: "96 ulasan",
    badge: "Favorit",
  },
  {
    name: "Bakery Surprise Box",
    seller: "Dapur Kemiling",
    image: "121.webp",
    price: 23800,
    originalPrice: 47600,
    discount: "50%",
    rating: "4.9",
    reviews: "114 ulasan",
    badge: "Food Rescue",
  },
];

const localStores = [
  {
    name: "Kopi Halaman",
    category: "Cafe",
    location: "Kedaton",
    image: "101.webp",
    rating: "5,0",
    reviews: "1 ulasan",
  },
  {
    name: "Roti Pagi",
    category: "Bakery",
    location: "Teluk Betung",
    image: "117.webp",
    rating: "4,5",
    reviews: "2 ulasan",
  },
  {
    name: "Dapur Kemiling",
    category: "Restaurant",
    location: "Kemiling",
    image: "121.webp",
    rating: "5,0",
    reviews: "1 ulasan",
  },
  {
    name: "Manis Lab Sukarame",
    category: "Dessert",
    location: "Sukarame",
    image: "123.webp",
    rating: null,
    reviews: "Belum ada ulasan",
  },
];

function Icon({ type }: { type: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (type === "cart") {
    return <svg viewBox="0 0 24 24" className="h-5 w-5" {...common}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>;
  }

  if (type === "bell") {
    return <svg viewBox="0 0 24 24" className="h-5 w-5" {...common}><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" /><path d="M10 21h4" /></svg>;
  }

  if (type === "location") {
    return <svg viewBox="0 0 24 24" className="h-4 w-4" {...common}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
  }

  if (type === "home") {
    return <svg viewBox="0 0 24 24" className="h-5 w-5" {...common}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1Z" /></svg>;
  }

  if (type === "explore") {
    return <svg viewBox="0 0 24 24" className="h-5 w-5" {...common}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4m-2-8-2 5-5 2 2-5Z" /></svg>;
  }

  if (type === "heart") {
    return <svg viewBox="0 0 24 24" className="h-5 w-5" {...common}><path d="M20.8 8.8c0 5.5-8.8 11-8.8 11s-8.8-5.5-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" /></svg>;
  }

  if (type === "orders") {
    return <svg viewBox="0 0 24 24" className="h-5 w-5" {...common}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /></svg>;
  }

  return <svg viewBox="0 0 24 24" className="h-5 w-5" {...common}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>;
}

const navigation = [
  { name: "Beranda", href: "/", icon: "home" },
  { name: "Jelajahi", href: "/explore", icon: "explore" },
  { name: "Favorit", href: "/favorites", icon: "heart" },
  { name: "Pesanan", href: "/orders", icon: "orders" },
  { name: "Profil", href: "/profile", icon: "user" },
];

const formatPrice = (price: number) =>
  `Rp${price.toLocaleString("id-ID")}`;

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8faf8] text-[#252b25]">
      <div className="mx-auto flex min-h-screen max-w-[1440px] bg-white">

        <aside className="hidden w-[190px] shrink-0 flex-col border-r border-[#edf0ed] bg-white px-5 py-7 lg:flex">
          <Link href="/" className="mb-2 inline-flex items-center">
            <img
              src="/yumrush-wordmark-official.png"
              alt="Yumrush"
              className="h-auto w-[145px] object-contain object-left"
            />
          </Link>

          <p className="mb-10 text-[11px] leading-relaxed text-[#858b85]">
            Selamatkan makanan, hemat lebih banyak
          </p>

          <nav className="flex flex-col gap-2">
            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${
                  index === 0 ? "bg-[#edf5ef] text-[#16834a]" : "text-[#707970] hover:bg-[#f5f8f5]"
                }`}
              >
                <Icon type={item.icon} />
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-[#edf5ef] p-4">
            <p className="text-sm font-extrabold leading-snug text-[#194d32]">Ayo Jadi Partner Yumrush!</p>
            <Link
              href="/register"
              className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-[#164c32] px-4 py-2.5 text-xs font-bold text-white"
            >
              Gabung Sekarang
            </Link>
          </div>
        </aside>

        <div className="min-w-0 flex-1 pb-24 lg:pb-8">
          <header className="flex h-[76px] items-center justify-between border-b border-[#edf0ed] px-5 sm:px-8 lg:px-10">
            <div className="flex items-center gap-2 rounded-xl bg-[#f1f6f1] px-3 py-2.5 text-[#194d32]">
              <Icon type="location" />
              <div>
                <p className="text-[10px] text-[#818981]">Lokasi kamu</p>
                <p className="text-xs font-bold sm:text-sm">Bandar Lampung</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/cart" aria-label="Keranjang" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8ece8] text-[#194d32]">
                <Icon type="cart" />
              </Link>
              <Link href="/notifications" aria-label="Notifikasi" className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#e8ece8] text-[#194d32]">
                <Icon type="bell" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#ff8735]" />
              </Link>
              <Link href="/profile" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf5ee] text-sm font-bold text-[#194d32]">N</Link>
            </div>
          </header>

          <div className="mx-auto max-w-[1120px] px-5 py-7 sm:px-8 lg:px-10">
            <section className="mb-6">
              <p className="text-sm font-semibold text-[#737a73]">Halo, Nazwa!</p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-[30px]">
                Makanan enak ada di dekatmu.
              </h1>
            </section>

            <section className="relative flex min-h-[245px] overflow-hidden rounded-[22px] bg-[#164c32] sm:min-h-[265px]">
              <img
                src="/assets/rescue/yumrush-food-rescue-banner.jpg"
                alt="Food Rescue"
                className="absolute right-0 top-0 h-full w-[52%] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#164c32] via-[#164c32]/95 to-transparent" />
              <div className="relative z-10 flex w-[70%] flex-col items-start justify-center p-6 sm:p-8">
                <p className="text-xs font-extrabold tracking-[3px] text-[#ffd4a9]">FOOD RESCUE</p>
                <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-[30px]">
                  Selamatkan makanan.
                  <br />
                  Belanja lebih hemat.
                </h2>
                <p className="mt-3 max-w-[310px] text-sm leading-relaxed text-white/90">
                  Temukan menu lokal dengan harga spesial.
                </p>
                <Link href="/explore" className="mt-5 rounded-lg bg-[#ff8735] px-5 py-3 text-sm font-bold text-[#44240f]">
                  Jelajahi Sekarang
                </Link>
              </div>
            </section>

            <section className="mt-5 flex flex-col justify-between gap-4 rounded-[18px] border border-[#eadccc] bg-[#fff8ef] p-5 sm:flex-row sm:items-center sm:px-7">
              <div>
                <p className="text-[10px] font-extrabold tracking-[1.5px] text-[#99502e]">PROMO PENGGUNA BARU</p>
                <h2 className="mt-2 text-lg font-extrabold text-[#392b22]">Selamat datang di Yumrush!</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#55473e]">
                  Voucher spesial untuk transaksi pertama, ditanggung Yumrush.
                </p>
              </div>
              <Link href="/voucher" className="shrink-0 rounded-lg bg-[#164c32] px-5 py-3 text-xs font-bold text-white">
                Lihat Voucher
              </Link>
            </section>

            <section className="mt-7">
              <h2 className="text-lg font-extrabold text-[#194d32]">Dampak Baikmu</h2>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 rounded-[18px] bg-[#edf5ef] p-4 sm:p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#16834a]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 10-8 8-16Z" />
                      <path d="M4 21c3-5 7-8 12-11" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xl font-extrabold text-[#194d32]">244</p>
                    <p className="text-[11px] font-semibold text-[#526458] sm:text-xs">Porsi terselamatkan</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-[18px] bg-[#edf5ef] p-4 sm:p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#16834a]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 9h18v11H3z" />
                      <path d="M3 9l2-5h14l2 5M8 14h8" />
                      <path d="M7 4v5m10-5v5" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xl font-extrabold text-[#194d32]">Rp427.720</p>
                    <p className="text-[11px] font-semibold text-[#526458] sm:text-xs">Uang yang dihemat</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-7">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-[#194d32]">Jelajahi Kategori</h2>
                <Link href="/explore" className="text-xs font-bold text-[#164c32]">Lihat Semua</Link>
              </div>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
                {categories.map((category, index) => (
                  <Link
                    key={category}
                    href="/explore"
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
                      index === 0 ? "bg-[#164c32] text-white" : "border border-[#e8ece8] bg-white text-[#687168]"
                    }`}
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </section>

            <section className="mt-7">
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-[#194d32]">Makanan Terdekat</h2>
                  <p className="mt-1 text-xs text-[#858b85]">Penawaran dari usaha kuliner lokal</p>
                </div>
                <Link href="/explore" className="text-xs font-bold text-[#164c32]">Lihat Semua</Link>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {foods.map((food) => (
                  <Link href="/explore" key={food.image} className="overflow-hidden rounded-[16px] border border-[#edf0ed] bg-white">
                    <div className="relative h-[125px] overflow-hidden bg-[#f1f2ef] sm:h-[150px]">
                      <img
                        src={`/assets/explore/${food.image}`}
                        alt={food.name}
                        className="h-full w-full object-cover grayscale"
                      />
                      <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#687168]">
                        <Icon type="heart" />
                      </span>
                    </div>
                    <div className="p-3">
                      <h3 className="text-xs font-bold text-[#303830]">{food.name}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section className="mt-9">
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-[#194d32]">Populer di Bandar Lampung</h2>
                  <p className="mt-1 text-xs text-[#858b85]">
                    Pilihan favorit dari usaha kuliner lokal
                  </p>
                </div>
                <Link href="/explore" className="text-xs font-bold text-[#164c32]">
                  Lihat Semua
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {popularFoods.map((food) => (
                  <Link
                    href="/explore"
                    key={food.name}
                    className="group overflow-hidden rounded-[18px] border border-[#edf0ed] bg-white transition-shadow hover:shadow-md"
                  >
                    <div className="relative h-[180px] overflow-hidden bg-[#f1f2ef]">
                      <img
                        src={`/assets/explore/${food.image}`}
                        alt={food.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />

                      <span className="absolute left-3 top-3 rounded-full bg-[#164c32] px-3 py-1.5 text-[10px] font-bold text-white">
                        {food.badge}
                      </span>

                      <span className="absolute left-3 bottom-3 rounded-lg bg-[#ff8735] px-2.5 py-1.5 text-xs font-extrabold text-[#44240f]">
                        -{food.discount}
                      </span>

                      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#687168] shadow-sm">
                        <Icon type="heart" />
                      </span>
                    </div>

                    <div className="p-4">
                      <p className="text-[11px] font-medium text-[#858b85]">
                        {food.seller}
                      </p>

                      <h3 className="mt-1 text-sm font-extrabold text-[#303830]">
                        {food.name}
                      </h3>

                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-base font-extrabold text-[#164c32]">
                          {formatPrice(food.price)}
                        </span>
                        <span className="text-xs text-[#a0a6a0] line-through">
                          {formatPrice(food.originalPrice)}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-[#edf0ed] pt-3">
                        <div className="flex items-center gap-1.5 text-xs text-[#687168]">
                          <span className="text-[#f5a623]">★</span>
                          <span className="font-bold text-[#303830]">{food.rating}</span>
                          <span>({food.reviews})</span>
                        </div>

                        <span className="rounded-full bg-[#f1f2ef] px-2.5 py-1 text-[10px] font-semibold text-[#858b85]">
                          Promo berakhir
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section className="mt-9">
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-[#194d32]">Toko Lokal</h2>
                  <p className="mt-1 text-xs text-[#858b85]">
                    Kenali usaha kuliner di sekitarmu
                  </p>
                </div>
                <Link href="/explore" className="text-xs font-bold text-[#164c32]">
                  Lihat Semua
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {localStores.map((store) => (
                  <Link
                    href="/explore"
                    key={store.name}
                    className="group overflow-hidden rounded-[18px] border border-[#edf0ed] bg-white transition-shadow hover:shadow-md"
                  >
                    <div className="h-[135px] overflow-hidden bg-[#f1f2ef] sm:h-[155px]">
                      <img
                        src={`/assets/explore/${store.image}`}
                        alt={store.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-3 sm:p-4">
                      <h3 className="text-xs font-extrabold text-[#303830] sm:text-sm">
                        {store.name}
                      </h3>

                      <p className="mt-1 text-[11px] text-[#858b85]">
                        {store.category} · {store.location}
                      </p>

                      <div className="mt-3 flex items-center gap-1.5 text-xs">
                        {store.rating ? (
                          <>
                            <span className="text-[#f5a623]">★</span>
                            <span className="font-bold text-[#303830]">
                              {store.rating}
                            </span>
                            <span className="text-[#858b85]">
                              ({store.reviews})
                            </span>
                          </>
                        ) : (
                          <span className="text-[11px] text-[#858b85]">
                            {store.reviews}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      <nav className="fixed bottom-0 left-0 z-30 flex w-full items-center justify-around border-t border-[#e9eee9] bg-white px-2 py-3 lg:hidden">
        {navigation.map((item, index) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex min-w-0 flex-col items-center gap-1 ${index === 0 ? "text-[#16834a]" : "text-[#777e77]"}`}
          >
            <Icon type={item.icon} />
            <span className="text-[10px] font-bold">{item.name}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
