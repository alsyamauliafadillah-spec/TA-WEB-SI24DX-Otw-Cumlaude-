
"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    category: "Akun",
    question: "Bagaimana cara mengubah profil saya?",
    answer:
      "Buka halaman Profil Saya, lalu pilih Ubah Profil untuk memperbarui informasi akun.",
  },
  {
    category: "Pesanan",
    question: "Bagaimana cara melihat status pesanan?",
    answer:
      "Buka menu Pesanan Saya untuk melihat daftar pesanan dan status pesananmu.",
  },
  {
    category: "Pesanan",
    question: "Apakah pesanan bisa dibatalkan?",
    answer:
      "Pembatalan bergantung pada status pesanan. Hubungi pusat bantuan jika membutuhkan bantuan.",
  },
  {
    category: "Pembayaran",
    question: "Metode pembayaran apa saja yang tersedia?",
    answer:
      "Metode pembayaran yang tersedia akan ditampilkan pada halaman checkout.",
  },
  {
    category: "Food Rescue",
    question: "Apa itu Food Rescue?",
    answer:
      "Food Rescue adalah paket makanan yang masih layak dikonsumsi dan ditawarkan dengan harga lebih hemat untuk mengurangi pemborosan makanan.",
  },
  {
    category: "Food Rescue",
    question: "Apakah isi paket selalu sama?",
    answer:
      "Isi paket dapat berbeda sesuai ketersediaan makanan dari masing-masing mitra.",
  },
];

const categories = ["Semua", "Akun", "Pesanan", "Pembayaran", "Food Rescue"];

export default function HelpPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [search, setSearch] = useState("");
  const [opened, setOpened] = useState<number | null>(null);

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      selectedCategory === "Semua" ||
      faq.category === selectedCategory;

    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto min-h-screen max-w-3xl">
        <header className="flex items-center gap-4 border-b border-[#eee] px-6 py-5">
          <Link href="/profile" className="text-2xl text-[#185438]">
            ←
          </Link>
          <h1 className="text-xl font-bold text-[#185438]">
            Pusat Bantuan
          </h1>
        </header>

        <section className="bg-[#185438] px-6 py-8 text-white">
          <h2 className="text-2xl font-bold">
            Ada yang bisa kami bantu?
          </h2>
          <p className="mt-2 text-sm text-white/80">
            Temukan jawaban dari pertanyaan seputar Yumrush.
          </p>

          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setOpened(null);
            }}
            placeholder="Cari pertanyaan..."
            className="mt-5 w-full rounded-xl bg-white px-4 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400"
          />
        </section>

        <section className="px-5 py-6">
          <h2 className="mb-4 font-bold text-[#292929]">
            Kategori bantuan
          </h2>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setOpened(null);
                }}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  selectedCategory === category
                    ? "border-[#185438] bg-[#185438] text-white"
                    : "border-gray-200 bg-white text-gray-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="px-5 pb-10">
          <h2 className="mb-4 font-bold text-[#292929]">
            Pertanyaan yang sering diajukan
          </h2>

          <div className="space-y-3">
            {filteredFaqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#eaeaea]"
              >
                <button
                  onClick={() =>
                    setOpened(opened === index ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-3 p-4 text-left"
                >
                  <span className="text-sm font-semibold text-[#292929]">
                    {faq.question}
                  </span>
                  <span className="text-xl text-[#185438]">
                    {opened === index ? "−" : "+"}
                  </span>
                </button>

                {opened === index && (
                  <p className="border-t border-[#eee] px-4 py-4 text-sm leading-6 text-gray-600">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}

            {filteredFaqs.length === 0 && (
              <p className="rounded-xl bg-gray-50 p-5 text-center text-sm text-gray-500">
                Pertanyaan tidak ditemukan.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
