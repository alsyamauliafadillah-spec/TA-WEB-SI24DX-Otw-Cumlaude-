
"use client";

import Link from "next/link";
import { useState } from "react";

const formatRupiah = (amount: number) =>
  "Rp" + amount.toLocaleString("id-ID");

export default function SellerFinancePage() {
  const [period, setPeriod] = useState("7 hari terakhir");
  const [showAccountForm, setShowAccountForm] = useState(false);
  const [bank, setBank] = useState("Bank BCA");
  const [accountNumber, setAccountNumber] = useState("2048");
  const [accountName, setAccountName] = useState("Ayu Pratama");
  const [savedMessage, setSavedMessage] = useState("");

  const handleSaveAccount = () => {
    if (!accountNumber.trim() || !accountName.trim()) {
      setSavedMessage("Lengkapi nomor rekening dan nama pemilik rekening.");
      return;
    }

    setSavedMessage(
      "Perubahan rekening tersimpan sebagai simulasi dan menunggu verifikasi."
    );
    setShowAccountForm(false);
  };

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
                  item.href === "/seller/finance"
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
                Seller Center / Keuangan
              </p>
              <h2 className="mt-1 text-lg font-bold sm:text-xl">Keuangan</h2>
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

          <div className="mx-auto max-w-7xl space-y-6 p-5 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-bold">Keuangan Toko</h1>
                <p className="mt-1 text-sm text-gray-500">
                  Pantau pendapatan, pencairan dana, dan rekening toko.
                </p>
              </div>

              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
              >
                <option>7 hari terakhir</option>
                <option>30 hari terakhir</option>
                <option>Bulan ini</option>
                <option>Semua periode</option>
              </select>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Total pendapatan bersih</p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-xl text-green-600">
                    ↗
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold">
                  Rp1.204.790
                </h3>
                <p className="mt-2 text-xs text-gray-400">
                  Setelah dikurangi komisi Yumrush
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Dana sedang diproses</p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-50 text-xl text-yellow-600">
                    ◷
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold">
                  Rp320.530
                </h3>
                <p className="mt-2 text-xs text-gray-400">
                  Menunggu proses pencairan
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Total dana sudah dicairkan</p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                    ✓
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold">
                  Rp778.620
                </h3>
                <p className="mt-2 text-xs text-gray-400">
                  Dana yang telah dicairkan
                </p>
              </div>
            </div>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-bold">Rekening pencairan</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Rekening tujuan penerimaan dana penjualan.
                  </p>
                </div>
                <span className="w-fit rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                  Terverifikasi · Demo
                </span>
              </div>

              <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-sm font-extrabold text-blue-700">
                    BCA
                  </div>
                  <div>
                    <p className="font-bold">{bank}</p>
                    <p className="mt-1 text-sm text-gray-500">
                      •••• {accountNumber} · {accountName}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Rekening pribadi
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setShowAccountForm(true);
                      setSavedMessage("");
                    }}
                    className="rounded-xl border border-orange-500 px-4 py-2.5 text-sm font-semibold text-orange-600 hover:bg-orange-50"
                  >
                    Ubah Rekening
                  </button>
                  <button
                    onClick={() => {
                      setShowAccountForm(true);
                      setAccountNumber("");
                      setAccountName("");
                      setSavedMessage("");
                    }}
                    className="rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
                  >
                    + Tambah Rekening
                  </button>
                </div>
              </div>

              {showAccountForm && (
                <div className="mt-5 rounded-xl border border-orange-100 bg-orange-50/50 p-4 sm:p-5">
                  <h4 className="font-bold">Data rekening pencairan</h4>
                  <p className="mt-1 text-xs text-gray-500">
                    Isi data rekening tujuan. Ini hanya simulasi, tidak
                    mengirim atau memverifikasi rekening sungguhan.
                  </p>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-medium">
                      Nama bank
                      <select
                        value={bank}
                        onChange={(e) => setBank(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 font-normal outline-none focus:border-orange-400"
                      >
                        <option>Bank BCA</option>
                        <option>Bank BRI</option>
                        <option>Bank Mandiri</option>
                        <option>Bank BNI</option>
                        <option>Bank Syariah Indonesia</option>
                      </select>
                    </label>

                    <label className="text-sm font-medium">
                      Nomor rekening
                      <input
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value)}
                        placeholder="Masukkan nomor rekening"
                        className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 font-normal outline-none focus:border-orange-400"
                      />
                    </label>

                    <label className="text-sm font-medium sm:col-span-2">
                      Nama pemilik rekening
                      <input
                        value={accountName}
                        onChange={(e) => setAccountName(e.target.value)}
                        placeholder="Sesuai nama pada rekening"
                        className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 font-normal outline-none focus:border-orange-400"
                      />
                    </label>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={handleSaveAccount}
                      className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
                    >
                      Simpan Rekening
                    </button>
                    <button
                      onClick={() => setShowAccountForm(false)}
                      className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}

              {savedMessage && (
                <p className="mt-4 rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
                  {savedMessage}
                </p>
              )}

              <div className="mt-5 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-800">
                <p className="font-semibold">Informasi rekening</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs sm:text-sm">
                  <li>Rekening pribadi harus menggunakan nama pemilik usaha.</li>
                  <li>Rekening pihak ketiga perlu dilengkapi bukti kuasa.</li>
                  <li>Rekening baru atau perubahan rekening memerlukan verifikasi sebelum dana dapat ditransfer.</li>
                </ul>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="border-b border-gray-100 p-5 sm:p-6">
                <h3 className="font-bold">Riwayat pencairan</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Informasi proses pencairan dana dari penjualan toko.
                </p>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600">
                    ◷
                  </div>
                  <div>
                    <p className="font-semibold">Pencairan otomatis</p>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      Pencairan dana dijadwalkan setiap hari setelah pesanan
                      selesai dan pembayaran terkonfirmasi, setelah dikurangi
                      komisi Yumrush sebesar 5%.
                    </p>
                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      Waktu dana masuk mengikuti proses penyedia pembayaran
                      dan bank tujuan.
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-dashed border-gray-200 p-5 text-center">
                  <p className="font-semibold text-gray-700">
                    Belum ada detail pencairan terbaru
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Detail pencairan akan ditampilkan di sini pada sistem
                    sebenarnya.
                  </p>
                </div>
              </div>
            </section>

            <p className="text-center text-xs text-gray-400">
              Data keuangan merupakan simulasi untuk prototipe Yumrush.
              Tidak ada transaksi atau transfer dana sungguhan.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
