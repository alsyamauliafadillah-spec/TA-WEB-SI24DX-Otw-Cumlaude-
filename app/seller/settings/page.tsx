
"use client";

import Link from "next/link";
import { useState } from "react";

const initialHours = [
  { day: "Senin", open: "07:00", close: "21:00", active: true },
  { day: "Selasa", open: "07:00", close: "21:00", active: true },
  { day: "Rabu", open: "07:00", close: "21:00", active: true },
  { day: "Kamis", open: "07:00", close: "21:00", active: true },
  { day: "Jumat", open: "07:00", close: "21:00", active: true },
  { day: "Sabtu", open: "07:00", close: "21:00", active: true },
  { day: "Minggu", open: "07:00", close: "21:00", active: true },
];

export default function SellerSettingsPage() {
  const [storeName, setStoreName] = useState("Roti Pagi");
  const [owner, setOwner] = useState("Ayu Pratama");
  const [address, setAddress] = useState(
    "Jl. Ikan Kakap, Teluk Betung, Bandar Lampung"
  );
  const [phone, setPhone] = useState("0812 0000 2048");
  const [village, setVillage] = useState("Pesawahan");
  const [district, setDistrict] = useState("Teluk Betung Selatan");
  const [description, setDescription] = useState(
    "Bakery lokal dengan pilihan pastry dan roti surplus harian."
  );
  const [isOpen, setIsOpen] = useState(true);
  const [hours, setHours] = useState(initialHours);
  const [showHours, setShowHours] = useState(false);
  const [photoName, setPhotoName] = useState("");
  const [message, setMessage] = useState("");

  const updateHours = (
    index: number,
    field: "open" | "close" | "active",
    value: string | boolean
  ) => {
    setHours((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const handleSave = () => {
    if (
      !storeName.trim() ||
      !owner.trim() ||
      !address.trim() ||
      !phone.trim()
    ) {
      setMessage("Mohon lengkapi nama toko, pemilik, alamat, dan nomor telepon.");
      return;
    }

    setMessage(
      "Pengaturan toko berhasil disimpan sebagai simulasi prototipe."
    );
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
                  item.href === "/seller/settings"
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
                Seller Center / Pengaturan Toko
              </p>
              <h2 className="mt-1 text-lg font-bold sm:text-xl">
                Pengaturan Toko
              </h2>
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
            <div>
              <h1 className="text-2xl font-bold">Pengaturan Toko</h1>
              <p className="mt-1 text-sm text-gray-500">
                Kelola informasi dan identitas toko kamu di Yumrush.
              </p>
            </div>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6">
                <h3 className="font-bold">Informasi dasar toko</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Informasi utama yang akan ditampilkan kepada pelanggan.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold">
                  Nama toko
                  <input
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none focus:border-orange-400"
                    placeholder="Masukkan nama toko"
                  />
                </label>

                <label className="text-sm font-semibold">
                  Nama pemilik usaha
                  <input
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none focus:border-orange-400"
                    placeholder="Nama pemilik usaha"
                  />
                </label>

                <label className="text-sm font-semibold sm:col-span-2">
                  Alamat toko
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows={2}
                    className="mt-2 w-full resize-y rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none focus:border-orange-400"
                    placeholder="Masukkan alamat lengkap toko"
                  />
                </label>

                <label className="text-sm font-semibold">
                  Kelurahan
                  <input
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none focus:border-orange-400"
                    placeholder="Nama kelurahan"
                  />
                </label>

                <label className="text-sm font-semibold">
                  Kecamatan
                  <input
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none focus:border-orange-400"
                    placeholder="Nama kecamatan"
                  />
                </label>

                <label className="text-sm font-semibold sm:col-span-2">
                  Nomor telepon
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none focus:border-orange-400"
                    placeholder="Contoh: 0812 0000 2048"
                  />
                </label>

                <label className="text-sm font-semibold sm:col-span-2">
                  Deskripsi usaha
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    maxLength={300}
                    className="mt-2 w-full resize-y rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none focus:border-orange-400"
                    placeholder="Ceritakan tentang usaha kamu..."
                  />
                  <span className="mt-1 block text-right text-xs font-normal text-gray-400">
                    {description.length}/300 karakter
                  </span>
                </label>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="font-bold">Foto toko</h3>
              <p className="mt-1 text-sm text-gray-500">
                Pilih foto yang menggambarkan toko atau produk kamu.
              </p>

              <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 px-5 py-8 text-center transition hover:border-orange-300 hover:bg-orange-50">
                <span className="text-3xl">📷</span>
                <span className="mt-3 text-sm font-semibold text-gray-700">
                  Pilih foto toko
                </span>
                <span className="mt-1 text-xs text-gray-400">
                  Format JPG, PNG, atau WEBP
                </span>
                {photoName && (
                  <span className="mt-3 max-w-full truncate text-xs font-medium text-orange-600">
                    {photoName}
                  </span>
                )}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) =>
                    setPhotoName(e.target.files?.[0]?.name || "")
                  }
                />
              </label>
              <p className="mt-2 text-xs text-gray-400">
                Pemilihan foto hanya simulasi dan belum mengunggah gambar ke server.
              </p>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-bold">Status toko</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Atur apakah toko menerima pesanan pelanggan.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className={`flex w-fit items-center gap-3 rounded-full px-4 py-2 text-sm font-semibold ${
                    isOpen
                      ? "bg-green-50 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isOpen ? "bg-green-500" : "bg-gray-400"
                    }`}
                  />
                  {isOpen ? "Buka" : "Tutup"}
                  <span className="text-xs">↔</span>
                </button>
              </div>

              <div className="mt-5 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowHours(!showHours)}
                  className="flex w-full items-center justify-between gap-3 text-left"
                >
                  <div>
                    <p className="text-sm font-semibold">
                      Atur jam operasional per hari
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Sesuaikan jam buka dan tutup toko setiap hari.
                    </p>
                  </div>
                  <span className="text-lg text-gray-500">
                    {showHours ? "−" : "+"}
                  </span>
                </button>

                {showHours && (
                  <div className="mt-5 space-y-3">
                    {hours.map((item, index) => (
                      <div
                        key={item.day}
                        className="grid gap-3 rounded-xl bg-gray-50 p-3 sm:grid-cols-[1fr_auto_auto_auto] sm:items-center"
                      >
                        <label className="flex items-center gap-2 text-sm font-medium">
                          <input
                            type="checkbox"
                            checked={item.active}
                            onChange={(e) =>
                              updateHours(index, "active", e.target.checked)
                            }
                            className="h-4 w-4 accent-orange-500"
                          />
                          {item.day}
                        </label>

                        <label className="text-xs text-gray-500">
                          Buka
                          <input
                            type="time"
                            value={item.open}
                            disabled={!item.active}
                            onChange={(e) =>
                              updateHours(index, "open", e.target.value)
                            }
                            className="mt-1 block rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm text-gray-700 disabled:bg-gray-100"
                          />
                        </label>

                        <label className="text-xs text-gray-500">
                          Tutup
                          <input
                            type="time"
                            value={item.close}
                            disabled={!item.active}
                            onChange={(e) =>
                              updateHours(index, "close", e.target.value)
                            }
                            className="mt-1 block rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm text-gray-700 disabled:bg-gray-100"
                          />
                        </label>

                        <span className="text-xs text-gray-400">
                          {item.active ? "Beroperasi" : "Libur"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold">Simpan perubahan toko</p>
                <p className="mt-1 text-xs text-gray-400">
                  Pastikan informasi toko sudah benar sebelum menyimpan.
                </p>
              </div>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Simpan Pengaturan
              </button>
            </div>

            {message && (
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700">
                {message}
              </div>
            )}

            <p className="pb-4 text-center text-xs text-gray-400">
              Pengaturan toko merupakan simulasi prototipe Yumrush dan belum
              terhubung dengan server.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
