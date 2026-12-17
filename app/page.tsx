
"use client";

import Link from "next/link";

const impactItems = [
  {
    icon: "♧",
    value: "244",
    label: "Porsi terselamatkan",
  },
  {
    icon: "♧",
    value: "Rp427.720",
    label: "Uang yang dihemat",
  },
];

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" />
      <path d="M10 21h4" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8faf8] text-[#252b25]">
      <div className="mx-auto min-h-screen w-full max-w-[1200px] bg-white pb-28 shadow-sm">

        {/* HEADER */}
        <header className="flex items-center justify-between gap-3 border-b border-[#edf0ed] px-5 py-4 sm:px-8">
          <button className="flex items-center gap-3 rounded-2xl bg-[#f1f6f1] px-4 py-3 text-[#194d32]">
            <LocationIcon />
            <span className="text-sm font-bold sm:text-base">
              Bandar Lampung
            </span>
          </button>

          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              aria-label="Keranjang"
              className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#e8ece8] text-[#194d32]"
            >
              <CartIcon />
            </Link>

            <button
              aria-label="Notifikasi"
              className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#e8ece8] text-[#194d32]"
            >
              <BellIcon />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#ff8735]" />
            </button>

            <Link
              href="/profile"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#edf5ee] font-bold text-[#194d32]"
            >
              N
            </Link>
          </div>
        </header>

        {/* KONTEN BERANDA */}
        <div className="px-5 sm:px-8">

          {/* SAPAAN */}
          <section className="pb-7 pt-3">
            <p className="text-base font-semibold text-[#737a73]">
              Halo, Nazwa!
            </p>
            <h1 className="mt-2 text-[27px] font-extrabold leading-tight tracking-tight sm:text-4xl">
              Makanan enak ada di dekatmu.
            </h1>
          </section>

          {/* FOOD RESCUE BANNER */}
          <section className="relative min-h-[265px] overflow-hidden rounded-[30px] bg-[#164c32] sm:min-h-[300px]">
            <div className="absolute inset-0 bg-gradient-to-r from-[#164c32] via-[#164c32]/95 to-transparent" />

            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000"
              alt="Makanan Food Rescue"
              className="absolute right-0 top-0 h-full w-[52%] object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#164c32] via-[#164c32]/95 to-transparent" />

            <div className="relative z-10 flex min-h-[265px] max-w-[520px] flex-col items-start justify-center p-5 sm:min-h-[300px] sm:p-8">
              <p className="text-sm font-extrabold tracking-[3px] text-[#ffd4a9]">
                FOOD RESCUE
              </p>

              <h2 className="mt-3 text-[23px] font-extrabold leading-tight text-white sm:text-3xl">
                Selamatkan makanan.
                <br />
                Belanja lebih hemat.
              </h2>

              <p className="mt-3 max-w-[300px] text-base leading-relaxed text-white/90 sm:text-lg">
                Temukan menu lokal dengan harga spesial.
              </p>

              <Link
                href="/explore"
                className="mt-5 rounded-2xl bg-[#ff8735] px-5 py-4 text-base font-extrabold text-[#44240f] transition hover:bg-[#ff9b59]"
              >
                Jelajahi Sekarang
              </Link>
            </div>
          </section>

          {/* VOUCHER */}
          <section className="mt-6 rounded-[24px] border border-[#eadccc] bg-[#fff8ef] p-5 sm:p-7">
            <p className="text-sm font-extrabold tracking-wide text-[#99502e]">
              PROMO PENGGUNA BARU
            </p>

            <h2 className="mt-2 text-xl font-extrabold text-[#392b22]">
              Selamat datang di Yumrush!
            </h2>

            <p className="mt-2 max-w-[500px] text-base leading-relaxed text-[#55473e]">
              Voucher spesial untuk transaksi pertama,
              ditanggung Yumrush.
            </p>

            <Link
              href="/voucher"
              className="mt-4 inline-flex rounded-2xl bg-[#164c32] px-5 py-3.5 text-base font-bold text-white transition hover:bg-[#22633f]"
            >
              Lihat Voucher
            </Link>
          </section>

          {/* DAMPAK BAIKMU */}
          <section className="mt-8">
            <h2 className="text-[21px] font-extrabold text-[#194d32]">
              Dampak Baikmu
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5">
              {impactItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[24px] bg-[#edf5ef] p-4 sm:p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl text-[#194d32]">
                    {item.icon}
                  </div>

                  <p className="mt-4 text-xl font-extrabold text-[#194d32] sm:text-2xl">
                    {item.value}
                  </p>

                  <p className="mt-1 text-sm font-bold text-[#526458] sm:text-base">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* NAVIGASI BAWAH */}
        <nav className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-[1200px] -translate-x-1/2 items-center justify-around border-t border-[#e9eee9] bg-white px-2 py-3 shadow-[0_-4px_15px_rgba(0,0,0,0.04)]">
          {[
            { name: "Beranda", icon: "⌂", href: "/" },
            { name: "Jelajahi", icon: "⊙", href: "/explore" },
            { name: "Favorit", icon: "♡", href: "/favorites" },
            { name: "Pesanan", icon: "▢", href: "/orders" },
            { name: "Profil", icon: "♙", href: "/profile" },
          ].map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex min-w-0 flex-col items-center gap-1 ${
                index === 0 ? "text-[#194d32]" : "text-[#777e77]"
              }`}
            >
              <span className="flex h-8 items-center text-2xl">
                {item.icon}
              </span>
              <span className="text-xs font-bold sm:text-sm">
                {item.name}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
