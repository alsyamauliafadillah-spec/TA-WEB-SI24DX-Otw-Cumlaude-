
"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto min-h-screen max-w-3xl">
        <header className="flex items-center gap-4 border-b border-[#eee] px-6 py-5">
          <Link
            href="/profile"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-2xl text-[#185438] transition hover:bg-gray-50"
          >
            ←
          </Link>

          <h1 className="text-xl font-bold text-[#185438]">
            About Yumrush
          </h1>
        </header>

        <section className="px-6 py-8">
          <div className="mb-7 flex items-center gap-2">
            <span className="text-4xl">🛒</span>
            <span className="text-3xl font-extrabold tracking-tight">
              <span className="text-[#185438]">yum</span>
              <span className="text-[#F28C28]">rush</span>
            </span>
          </div>

          <p className="text-base font-bold leading-8 text-[#292929]">
            Yumrush adalah platform yang menghubungkan usaha kuliner
            dengan konsumen untuk menyelamatkan makanan berlebih yang
            masih layak konsumsi melalui penawaran harga diskon.
          </p>

          <div className="mt-7 rounded-3xl bg-[#EDF6F0] px-5 py-5">
            <p className="text-sm leading-7 text-[#426B55]">
              Makanan yang ditawarkan adalah makanan berlebih yang belum
              terjual dan masih layak dikonsumsi — bukan sisa makanan
              dari piring pelanggan.
            </p>
          </div>

          <p className="mt-6 text-sm leading-7 text-gray-500">
            Yumrush saat ini berfokus pada cafe, bakery, restaurant,
            dan usaha kuliner lokal di Bandar Lampung.
          </p>
        </section>
      </div>
    </main>
  );
}
