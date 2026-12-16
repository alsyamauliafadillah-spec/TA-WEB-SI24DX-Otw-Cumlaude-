
"use client";

import Link from "next/link";

const profileMenus = [
  {
    icon: "⌖",
    title: "Alamat Saya",
    description: "2 alamat di Bandar Lampung",
    href: "/profile/addresses",
  },
  {
    icon: "▢",
    title: "Pesanan Saya",
    description: "Lacak pesanan dan lihat ulasanmu",
    href: "/orders",
  },
  {
    icon: "♡",
    title: "Favorit",
    description: "2 menu tersimpan",
    href: "/favorites",
  },
  {
    icon: "♙",
    title: "Notifikasi",
    description: "Atur preferensi notifikasi",
    href: "/profile/notifications",
  },
  {
    icon: "♙",
    title: "Pusat Bantuan",
    description: "Pertanyaan umum dan bantuan pelanggan",
    href: "/profile/help",
  },
  {
    icon: "♙",
    title: "Tentang Yumrush",
    description: "Tentang aplikasi Yumrush",
    href: "/profile/about",
  },
  {
    icon: "♙",
    title: "Syarat & Ketentuan",
    description: "Ketentuan penggunaan",
    href: "/profile/terms",
  },
  {
    icon: "♙",
    title: "Kebijakan Privasi",
    description: "Informasi privasi pengguna",
    href: "/profile/privacy",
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
              item.label === "Profil"
                ? "text-[#145c38]"
                : "text-[#68716b]"
            }`}
          >
            <span
              className={`flex h-8 w-10 items-center justify-center rounded-full text-xl ${
                item.label === "Profil" ? "bg-[#edf4ee]" : ""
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

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-white pb-28 text-[#252525]">
      <div className="mx-auto max-w-[1200px] px-5 pt-6 sm:px-8">
        <header className="flex items-center justify-between gap-4">
          <h1 className="text-[27px] font-extrabold tracking-tight">
            Profil Saya
          </h1>

          <Link href="/" className="flex items-center gap-1">
            <span className="text-3xl font-black text-[#145c38]">🛒</span>
            <span className="text-xl font-extrabold text-[#145c38]">
              yum<span className="text-[#ff914d]">rush</span>
            </span>
          </Link>
        </header>

        <section className="mt-6 flex items-center gap-4 rounded-[28px] bg-[#f3f6f1] p-5 sm:p-6">
          <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-full bg-[#145c38] text-3xl font-bold text-white">
            N
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-extrabold">Nazwa</h2>
            <p className="mt-1 text-xs text-[#858585]">
              nazwa@gmail.com
            </p>
            <button
              type="button"
              onClick={() => alert("Fitur ubah profil akan dibuat selanjutnya.")}
              className="mt-3 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#28563c]"
            >
              Ubah Profil
            </button>
          </div>
        </section>

        <section className="mt-6 overflow-hidden rounded-[26px] border border-[#e8e8e8]">
          {profileMenus.map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className={`flex min-h-[78px] items-center gap-4 px-4 py-4 transition hover:bg-[#fafbf9] ${
                index !== profileMenus.length - 1
                  ? "border-b border-[#e8e8e8]"
                  : ""
              }`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f3f6f1] text-2xl text-[#28563c]">
                {item.icon}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">
                  {item.title}
                </span>
                <span className="mt-1 block text-[11px] text-[#999]">
                  {item.description}
                </span>
              </span>

              <span className="text-2xl text-[#b5b5b5]">›</span>
            </Link>
          ))}
        </section>
      </div>

      <BottomNav />
    </main>
  );
}
