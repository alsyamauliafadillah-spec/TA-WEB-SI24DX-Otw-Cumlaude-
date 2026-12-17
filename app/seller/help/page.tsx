
"use client";

import Link from "next/link";
import { useState } from "react";

const helpCategories = [
  {
    title: "Aturan harga dan biaya",
    icon: "💰",
    questions: [
      {
        question: "Bagaimana cara menentukan harga produk?",
        answer:
          "Seller dapat menentukan harga normal dan harga promo untuk setiap produk. Pastikan harga yang ditampilkan sesuai dengan produk yang dijual dan tidak menyesatkan pelanggan.",
      },
      {
        question: "Berapa komisi yang dikenakan oleh Yumrush?",
        answer:
          "Dalam simulasi Yumrush, komisi platform adalah sebesar 5% dari harga promo produk yang berhasil terjual.",
      },
      {
        question: "Apakah harga promo dapat diubah?",
        answer:
          "Harga promo dapat disesuaikan melalui halaman Daftar Produk. Perubahan harga pada prototipe ini hanya disimulasikan dan belum tersimpan ke server.",
      },
    ],
  },
  {
    title: "Pesanan, peninjauan, dan refund",
    icon: "📦",
    questions: [
      {
        question: "Bagaimana cara menerima pesanan baru?",
        answer:
          "Buka menu Pesanan pada Seller Center. Periksa detail pesanan, produk, metode pembayaran, dan metode pengambilan. Kemudian pilih Terima Pesanan untuk melanjutkan proses.",
      },
      {
        question: "Apa yang harus dilakukan jika pesanan bermasalah?",
        answer:
          "Seller dapat mengajukan peninjauan melalui detail pesanan. Sertakan informasi yang relevan agar masalah dapat diperiksa sesuai prosedur platform.",
      },
      {
        question: "Bagaimana proses pembatalan dan refund?",
        answer:
          "Pembatalan dan refund perlu mengikuti kebijakan pesanan serta status pembayaran. Pada prototipe ini, proses tersebut hanya berupa simulasi dan belum terhubung dengan layanan pembayaran.",
      },
    ],
  },
  {
    title: "Pick Up dan Delivery",
    icon: "🚚",
    questions: [
      {
        question: "Apa perbedaan Pick Up dan Delivery?",
        answer:
          "Pick Up memungkinkan pelanggan mengambil pesanan langsung di toko. Delivery menggunakan layanan pengantaran untuk mengirim pesanan kepada pelanggan.",
      },
      {
        question: "Kapan pesanan harus ditandai siap diambil?",
        answer:
          "Tandai pesanan siap diambil setelah produk selesai disiapkan dan sudah dapat diserahkan kepada pelanggan atau mitra kurir.",
      },
      {
        question: "Bagaimana jika kurir belum datang?",
        answer:
          "Pastikan status pesanan dan informasi pengambilan sudah benar. Seller dapat memantau pesanan melalui menu Pesanan.",
      },
    ],
  },
  {
    title: "Jadwal pencairan",
    icon: "🏦",
    questions: [
      {
        question: "Kapan dana penjualan dicairkan?",
        answer:
          "Dalam rancangan Yumrush, pencairan dijadwalkan secara otomatis setiap hari setelah pesanan selesai dan pembayaran terkonfirmasi, setelah dikurangi komisi platform.",
      },
      {
        question: "Mengapa dana belum masuk ke rekening?",
        answer:
          "Waktu penerimaan dana dapat mengikuti proses penyedia pembayaran dan bank tujuan. Pastikan rekening pencairan sudah benar dan berstatus terverifikasi.",
      },
      {
        question: "Apakah rekening pencairan dapat diganti?",
        answer:
          "Rekening dapat diubah melalui menu Keuangan. Perubahan rekening baru memerlukan proses verifikasi sebelum dana dapat ditransfer.",
      },
    ],
  },
];

export default function SellerHelpPage() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filteredCategories = helpCategories
    .map((category, index) => ({
      ...category,
      originalIndex: index,
      questions: category.questions.filter(
        (item) =>
          item.question.toLowerCase().includes(search.toLowerCase()) ||
          item.answer.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((category) => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-gray-800">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white p-6 lg:flex lg:flex-col">
          <Link href="/seller" className="mb-10">
            <h1 className="text-2xl font-extrabold text-orange-600">
              yumrush<span className="text-gray-800">.</span>
            </h1>
            <p className="mt-1 text-xs text-gray-400">Seller Center</p>
          </Link>

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Menu utama
          </p>

          <nav className="space-y-2">
            {[
              { label: "Beranda", href: "/seller", icon: "⌂" },
              { label: "Daftar Produk", href: "/seller/products", icon: "▦" },
              { label: "Pesanan", href: "/seller/orders", icon: "▤" },
              { label: "Riwayat Penjualan", href: "/seller/sales", icon: "▥" },
              { label: "Keuangan", href: "/seller/finance", icon: "Rp" },
              { label: "Pengaturan Toko", href: "/seller/settings", icon: "⚙" },
              { label: "Bantuan", href: "/seller/help", icon: "?" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  item.href === "/seller/help"
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-orange-600"
                }`}
              >
                <span className="w-5 text-center font-bold">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-orange-50 p-4">
            <p className="text-sm font-bold text-gray-800">Roti Pagi</p>
            <p className="mt-1 text-xs text-gray-500">Akun Seller</p>
            <Link
              href="/"
              className="mt-4 block text-xs font-semibold text-orange-600 hover:underline"
            >
              Kembali ke halaman utama →
            </Link>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-5 py-4 sm:px-8">
            <div>
              <p className="text-xs text-gray-400">
                Seller Center / Bantuan
              </p>
              <h2 className="mt-1 text-lg font-bold sm:text-xl">Bantuan</h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold">Ayu Pratama</p>
                <p className="text-xs text-gray-400">Pemilik Toko</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-600">
                AP
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-5xl space-y-6 p-5 sm:p-8">
            <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 to-orange-400 p-6 text-white sm:p-9">
              <p className="text-sm font-semibold text-orange-100">
                YUMRUSH SELLER CENTER
              </p>
              <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Ada yang bisa kami bantu?
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-orange-50">
                Temukan informasi dan panduan untuk mengelola toko,
                pesanan, serta pendapatan kamu.
              </p>

              <div className="mt-6 flex max-w-xl items-center gap-3 rounded-xl bg-white px-4 py-3 text-gray-500">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setOpenQuestion(null);
                  }}
                  placeholder="Cari pertanyaan atau panduan..."
                  className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="text-xs font-semibold text-orange-600"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </section>

            <section>
              <div className="mb-4">
                <h3 className="font-bold">Kategori bantuan</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Pilih topik yang ingin kamu pelajari.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {helpCategories.map((category, index) => (
                  <button
                    key={category.title}
                    onClick={() => {
                      setActiveCategory(index);
                      setSearch("");
                      setOpenQuestion(null);
                    }}
                    className={`flex items-center gap-4 rounded-2xl border bg-white p-4 text-left transition ${
                      activeCategory === index && !search
                        ? "border-orange-400 bg-orange-50"
                        : "border-gray-100 hover:border-orange-200"
                    }`}
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-2xl">
                      {category.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold">
                        {category.title}
                      </span>
                      <span className="mt-1 block text-xs text-gray-400">
                        {category.questions.length} pertanyaan
                      </span>
                    </span>
                    <span className="text-gray-400">→</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5">
                <h3 className="font-bold">
                  {search
                    ? "Hasil pencarian"
                    : helpCategories[activeCategory].title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Klik pertanyaan untuk melihat penjelasan lengkap.
                </p>
              </div>

              <div className="divide-y divide-gray-100">
                {(search
                  ? filteredCategories.flatMap((category) =>
                      category.questions.map((question) => ({
                        ...question,
                        categoryTitle: category.title,
                      }))
                    )
                  : helpCategories[activeCategory].questions.map(
                      (question) => ({
                        ...question,
                        categoryTitle: helpCategories[activeCategory].title,
                      })
                    )
                ).map((item) => (
                  <div key={item.question} className="py-4">
                    <button
                      onClick={() =>
                        setOpenQuestion(
                          openQuestion === item.question
                            ? null
                            : item.question
                        )
                      }
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span>
                        {search && (
                          <span className="mb-1 block text-xs font-medium text-orange-600">
                            {item.categoryTitle}
                          </span>
                        )}
                        <span className="text-sm font-semibold text-gray-800">
                          {item.question}
                        </span>
                      </span>
                      <span className="shrink-0 text-xl text-orange-500">
                        {openQuestion === item.question ? "−" : "+"}
                      </span>
                    </button>

                    {openQuestion === item.question && (
                      <p className="mt-3 pr-6 text-sm leading-7 text-gray-500">
                        {item.answer}
                      </p>
                    )}
                  </div>
                ))}

                {search &&
                  filteredCategories.every(
                    (category) => category.questions.length === 0
                  ) && (
                    <div className="py-12 text-center">
                      <p className="text-3xl">🔎</p>
                      <p className="mt-3 font-semibold">
                        Pertanyaan tidak ditemukan
                      </p>
                      <p className="mt-1 text-sm text-gray-400">
                        Coba gunakan kata kunci yang berbeda.
                      </p>
                    </div>
                  )}
              </div>
            </section>

            <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
              <div>
                <h3 className="font-bold">Masih membutuhkan bantuan?</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Hubungi tim bantuan jika informasi yang kamu cari belum tersedia.
                </p>
              </div>
              <a
                href="mailto:bantuan@yumrush.example"
                className="shrink-0 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
              >
                Hubungi Bantuan
              </a>
            </section>

            <p className="pb-4 text-center text-xs text-gray-400">
              Informasi bantuan merupakan konten simulasi untuk prototipe Yumrush.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
