
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type ProductStatus = "Aktif" | "Nonaktif" | "Menunggu";

type Product = {
  id: number;
  name: string;
  seller: string;
  category: string;
  price: number;
  discountPrice: number;
  stock: number;
  status: ProductStatus;
  date: string;
  emoji: string;
};

const initialProducts: Product[] = [
  { id: 1, name: "Croissant Rescue Box", seller: "Roti Pagi", category: "Bakery", price: 64000, discountPrice: 32000, stock: 8, status: "Aktif", date: "16 Des 2026", emoji: "🥐" },
  { id: 2, name: "Bakery Surprise Box", seller: "Roti Pagi", category: "Bakery", price: 72000, discountPrice: 39600, stock: 5, status: "Aktif", date: "15 Des 2026", emoji: "🍞" },
  { id: 3, name: "Dessert Rescue Box", seller: "Sweet Corner", category: "Dessert", price: 58000, discountPrice: 34800, stock: 0, status: "Nonaktif", date: "14 Des 2026", emoji: "🍰" },
  { id: 4, name: "Tea & Pastry Pair", seller: "Roti Pagi", category: "Minuman", price: 60000, discountPrice: 39000, stock: 6, status: "Aktif", date: "13 Des 2026", emoji: "🫖" },
  { id: 5, name: "Coffee & Drink Bundle", seller: "Kopi Halaman", category: "Minuman", price: 55000, discountPrice: 33000, stock: 4, status: "Nonaktif", date: "12 Des 2026", emoji: "☕" },
  { id: 6, name: "Nasi Ayam Komplit", seller: "Dapur Kemiling", category: "Makanan", price: 35000, discountPrice: 25000, stock: 12, status: "Aktif", date: "11 Des 2026", emoji: "🍱" },
  { id: 7, name: "Paket Snack Hemat", seller: "Saji Senja", category: "Snack", price: 40000, discountPrice: 28000, stock: 10, status: "Menunggu", date: "10 Des 2026", emoji: "🥨" },
];

const menus = [
  ["Dashboard", "/admin", "▦"],
  ["Verifikasi Seller", "/admin/verification", "✓"],
  ["Manajemen Pengguna", "/admin/users", "♙"],
  ["Manajemen Produk", "/admin/products", "◇"],
  ["Manajemen Pesanan", "/admin/orders", "▤"],
  ["Keuangan", "/admin/finance", "▣"],
  ["Laporan", "/admin/reports", "▥"],
  ["Pengaduan & Bantuan", "/admin/support", "▱"],
  ["Pengaturan", "/admin/settings", "⚙"],
];

const statusStyle: Record<ProductStatus, string> = {
  Aktif: "bg-[#e1f2e5] text-[#47845a]",
  Nonaktif: "bg-[#fbe7e5] text-[#b56c65]",
  Menunggu: "bg-[#fff0dc] text-[#a87536]",
};

function rupiah(value: number) {
  return "Rp" + value.toLocaleString("id-ID");
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [status, setStatus] = useState("Semua");
  const [seller, setSeller] = useState("Semua");
  const [selected, setSelected] = useState<Product | null>(null);
  const [notice, setNotice] = useState("");

  const filteredProducts = useMemo(() => {
    const keyword = search.toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(keyword) ||
        product.seller.toLowerCase().includes(keyword);

      const matchesCategory =
        category === "Semua" || product.category === category;

      const matchesStatus =
        status === "Semua" || product.status === status;

      const matchesSeller =
        seller === "Semua" || product.seller === seller;

      return matchesSearch && matchesCategory && matchesStatus && matchesSeller;
    });
  }, [products, search, category, status, seller]);

  const activeCount = products.filter((p) => p.status === "Aktif").length;
  const inactiveCount = products.filter((p) => p.status === "Nonaktif").length;
  const waitingCount = products.filter((p) => p.status === "Menunggu").length;
  const outOfStock = products.filter((p) => p.stock === 0).length;

  function toggleStatus(product: Product) {
    const nextStatus: ProductStatus =
      product.status === "Aktif" ? "Nonaktif" : "Aktif";

    setProducts((current) =>
      current.map((item) =>
        item.id === product.id ? { ...item, status: nextStatus } : item
      )
    );

    setNotice(`${product.name} sekarang berstatus ${nextStatus}.`);
    setSelected(null);
  }

  return (
    <div className="min-h-screen bg-[#f0f5f4] text-[#294641] lg:flex">
      <aside className="flex w-full flex-col bg-[#073b38] text-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-[178px]">
        <div className="px-4 pb-2 pt-5">
          <div className="flex h-10 items-center justify-center rounded-lg bg-white text-sm font-black text-[#17443e]">
            ♥ yumrush
          </div>
          <div className="mt-3 inline-block rounded-full bg-[#245a55] px-3 py-1 text-[9px] font-bold tracking-wide">
            ADMIN CENTER
          </div>
        </div>

        <nav className="mt-4 flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
          {menus.map(([label, href, icon]) => (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-[11px] font-semibold ${
                href === "/admin/products"
                  ? "bg-white text-[#17443e]"
                  : "text-[#d0e0dd] hover:bg-[#194e49]"
              }`}
            >
              <span className="text-sm">{icon}</span>
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto hidden border-t border-[#285652] p-4 lg:block">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#dcece8] text-xs font-bold text-[#17443e]">
              AR
            </div>
            <div>
              <p className="text-[11px] font-bold">Admin Rahma</p>
              <p className="text-[9px] text-[#bfd2cf]">Platform Operations</p>
            </div>
          </div>
          <p className="mt-5 text-[10px] text-[#bfd2cf]">Keluar & pilih POV</p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:ml-[178px] lg:px-7 lg:py-5">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[9px] font-bold tracking-[0.16em] text-[#82938f]">
              YUMRUSH ADMIN
            </p>
            <h1 className="mt-1 text-xl font-bold">Manajemen Produk</h1>
            <p className="mt-1 text-[11px] text-[#82938f]">
              Pantau dan kelola seluruh produk yang terdaftar di Yumrush.
            </p>
          </div>

          <button
            onClick={() => setNotice("Data produk diperbarui berdasarkan data simulasi.")}
            className="rounded-xl border border-[#dce5e2] bg-white px-4 py-2.5 text-[11px] font-semibold shadow-sm"
          >
            ↻ Perbarui data
          </button>
        </header>

        {notice && (
          <div className="mb-4 flex items-center justify-between rounded-xl bg-[#e1f2e5] p-3 text-xs text-[#39734b]">
            {notice}
            <button onClick={() => setNotice("")} className="ml-3 font-bold">×</button>
          </div>
        )}

        <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {[
            { label: "Total produk", value: products.length, color: "#9fc9c0" },
            { label: "Produk aktif", value: activeCount, color: "#a8d4ae" },
            { label: "Produk nonaktif", value: inactiveCount, color: "#e9b9b4" },
            { label: "Menunggu / stok habis", value: waitingCount + outOfStock, color: "#efd19c" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-[#e5ece9] bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-3 h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
              <p className="text-[11px] font-medium text-[#788b85]">{item.label}</p>
              <p className="mt-1 text-xl font-bold">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#e3ebe8] bg-white shadow-sm">
          <div className="border-b border-[#edf1ef] p-4 sm:p-5">
            <div className="mb-4">
              <h2 className="text-sm font-bold">Daftar seluruh produk</h2>
              <p className="mt-1 text-[10px] text-[#879691]">
                Kelola informasi dan status produk dari seluruh seller.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <label className="text-[10px] font-semibold text-[#526a65] xl:col-span-2">
                Cari produk atau seller
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Masukkan nama produk atau toko..."
                  className="mt-1.5 block w-full rounded-xl border border-[#dce5e2] px-3 py-2.5 text-xs font-normal outline-none focus:border-[#39877b]"
                />
              </label>

              <label className="text-[10px] font-semibold text-[#526a65]">
                Kategori
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-[#dce5e2] bg-white px-3 py-2.5 text-xs outline-none"
                >
                  <option>Semua</option>
                  <option>Bakery</option>
                  <option>Dessert</option>
                  <option>Minuman</option>
                  <option>Makanan</option>
                  <option>Snack</option>
                </select>
              </label>

              <label className="text-[10px] font-semibold text-[#526a65]">
                Status produk
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-[#dce5e2] bg-white px-3 py-2.5 text-xs outline-none"
                >
                  <option>Semua</option>
                  <option>Aktif</option>
                  <option>Nonaktif</option>
                  <option>Menunggu</option>
                </select>
              </label>

              <label className="text-[10px] font-semibold text-[#526a65]">
                Seller
                <select
                  value={seller}
                  onChange={(event) => setSeller(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-[#dce5e2] bg-white px-3 py-2.5 text-xs outline-none"
                >
                  <option>Semua</option>
                  <option>Roti Pagi</option>
                  <option>Sweet Corner</option>
                  <option>Kopi Halaman</option>
                  <option>Dapur Kemiling</option>
                  <option>Saji Senja</option>
                </select>
              </label>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-[10px]">
              <thead className="bg-[#edf4f3] text-[#526a65]">
                <tr>
                  {["Produk", "Seller", "Harga normal", "Harga diskon", "Stok", "Tanggal", "Status", "Aksi"].map((heading) => (
                    <th key={heading} className="px-3 py-4 first:pl-5">{heading}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-t border-[#edf1ef] hover:bg-[#fafcfb]">
                    <td className="px-3 py-4 pl-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f5ef] text-xl">
                          {product.emoji}
                        </div>
                        <div>
                          <p className="font-bold text-[#344e49]">{product.name}</p>
                          <p className="mt-1 text-[#879691]">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-4 text-[#697d78]">{product.seller}</td>
                    <td className="px-3 py-4 text-[#879691] line-through">{rupiah(product.price)}</td>
                    <td className="px-3 py-4 font-bold text-[#315c54]">{rupiah(product.discountPrice)}</td>
                    <td className="px-3 py-4">
                      <span className={product.stock === 0 ? "font-bold text-rose-600" : "text-[#697d78]"}>
                        {product.stock === 0 ? "Habis" : product.stock}
                      </span>
                    </td>
                    <td className="px-3 py-4 text-[#697d78]">{product.date}</td>
                    <td className="px-3 py-4">
                      <span className={`inline-block rounded-full px-2 py-1 text-[9px] font-bold ${statusStyle[product.status]}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <button
                        onClick={() => setSelected(product)}
                        className="rounded-xl border border-[#dce5e2] px-3 py-2.5 font-bold text-[#315c54] hover:bg-[#edf5f2]"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan={8} className="p-10 text-center text-[#82918d]">
                      Produk tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#edf1ef] px-5 py-3 text-[10px] text-[#91a09c]">
            Menampilkan {filteredProducts.length} dari {products.length} produk.
          </div>
        </section>

        <p className="mt-5 text-center text-[9px] text-[#9aa9a5]">
          Data simulasi Yumrush · Belum terhubung dengan database produk asli.
        </p>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102c29]/50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[9px] font-bold tracking-widest text-[#82938f]">DETAIL PRODUK</p>
                <h2 className="mt-2 text-lg font-bold">{selected.name}</h2>
              </div>
              <button onClick={() => setSelected(null)} className="rounded-lg px-2 text-xl text-[#82938f] hover:bg-[#f1f6f5]">×</button>
            </div>

            <div className="mt-5 rounded-xl bg-[#f3f7f5] p-4 text-xs">
              <div className="mb-4 flex h-16 items-center justify-center rounded-xl bg-white text-4xl">
                {selected.emoji}
              </div>
              {[
                ["Nama produk", selected.name],
                ["Nama seller", selected.seller],
                ["Kategori", selected.category],
                ["Harga normal", rupiah(selected.price)],
                ["Harga diskon", rupiah(selected.discountPrice)],
                ["Stok tersedia", selected.stock.toString()],
                ["Tanggal ditambahkan", selected.date],
                ["Status produk", selected.status],
              ].map(([label, value]) => (
                <div key={label} className="mb-3 last:mb-0">
                  <p className="text-[10px] text-[#879691]">{label}</p>
                  <p className="mt-1 font-semibold text-[#38534d]">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                onClick={() => setSelected(null)}
                className="rounded-xl border border-[#dce5e2] px-4 py-2.5 text-xs font-bold text-[#526a65]"
              >
                Tutup
              </button>
              <button
                onClick={() => toggleStatus(selected)}
                disabled={selected.stock === 0 && selected.status === "Nonaktif"}
                className="rounded-xl bg-[#176b5e] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#10564c] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {selected.status === "Aktif" ? "Nonaktifkan produk" : "Aktifkan produk"}
              </button>
            </div>

            <p className="mt-4 text-[9px] text-[#9aa9a5]">
              Perubahan status hanya simulasi dan belum tersimpan ke database.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
