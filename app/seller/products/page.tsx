
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  normalPrice: number;
  discountPrice: number;
  discount: number;
  stock: number;
  status: "Aktif" | "Habis" | "Nonaktif";
  emoji: string;
};

const initialProducts: Product[] = [
  { id: 1, name: "Croissant Rescue Box", normalPrice: 64000, discountPrice: 32000, discount: 50, stock: 8, status: "Aktif", emoji: "🥐" },
  { id: 2, name: "Bakery Surprise Box", normalPrice: 72000, discountPrice: 39600, discount: 45, stock: 5, status: "Aktif", emoji: "🥯" },
  { id: 3, name: "Dessert Rescue Box", normalPrice: 58000, discountPrice: 34800, discount: 40, stock: 0, status: "Habis", emoji: "🍫" },
  { id: 4, name: "Tea & Pastry Pair", normalPrice: 60000, discountPrice: 39000, discount: 35, stock: 6, status: "Aktif", emoji: "🧁" },
  { id: 5, name: "Coffee & Drink Bundle", normalPrice: 55000, discountPrice: 33000, discount: 40, stock: 4, status: "Nonaktif", emoji: "☕" },
];

const formatRupiah = (value: number) =>
  "Rp" + value.toLocaleString("id-ID");

const menuItems = [
  { label: "Beranda", href: "/seller", icon: "⌂" },
  { label: "Daftar Produk", href: "/seller/products", icon: "⬡" },
  { label: "Pesanan", href: "/seller/orders", icon: "♧" },
  { label: "Riwayat Penjualan", href: "/seller/sales", icon: "▥" },
  { label: "Keuangan", href: "/seller/finance", icon: "▣" },
  { label: "Pengaturan Toko", href: "/seller/settings", icon: "⚙" },
  { label: "Bantuan", href: "/seller/help", icon: "ⓘ" },
];

export default function SellerProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [actionId, setActionId] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "",
    normalPrice: "",
    discountPrice: "",
    stock: "",
    emoji: "🥐",
  });

  const activeCount = products.filter((p) => p.status === "Aktif").length;
  const soldOutCount = products.filter((p) => p.status === "Habis").length;
  const inactiveCount = products.filter((p) => p.status === "Nonaktif").length;

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "Semua" || product.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [products, search, filter]);

  function openAddModal() {
    setEditingId(null);
    setForm({ name: "", normalPrice: "", discountPrice: "", stock: "", emoji: "🥐" });
    setModalOpen(true);
  }

  function openEditModal(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      normalPrice: String(product.normalPrice),
      discountPrice: String(product.discountPrice),
      stock: String(product.stock),
      emoji: product.emoji,
    });
    setActionId(null);
    setModalOpen(true);
  }

  function saveProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const normalPrice = Number(form.normalPrice);
    const discountPrice = Number(form.discountPrice);
    const stock = Number(form.stock);

    if (
      !form.name.trim() ||
      !Number.isFinite(normalPrice) ||
      !Number.isFinite(discountPrice) ||
      !Number.isFinite(stock) ||
      normalPrice <= 0 ||
      discountPrice <= 0 ||
      discountPrice > normalPrice ||
      stock < 0
    ) {
      alert("Periksa kembali nama, harga, dan stok produk.");
      return;
    }

    const discount = Math.round((1 - discountPrice / normalPrice) * 100);

    if (editingId !== null) {
      setProducts((current) =>
        current.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: form.name.trim(),
                normalPrice,
                discountPrice,
                discount,
                stock,
                status: stock === 0 ? "Habis" : p.status === "Nonaktif" ? "Nonaktif" : "Aktif",
                emoji: form.emoji,
              }
            : p
        )
      );
    } else {
      setProducts((current) => [
        ...current,
        {
          id: Date.now(),
          name: form.name.trim(),
          normalPrice,
          discountPrice,
          discount,
          stock,
          status: stock === 0 ? "Habis" : "Aktif",
          emoji: form.emoji,
        },
      ]);
    }

    setModalOpen(false);
  }

  function deleteProduct(id: number) {
    if (window.confirm("Yakin ingin menghapus produk ini?")) {
      setProducts((current) => current.filter((p) => p.id !== id));
      setActionId(null);
    }
  }

  function toggleStatus(product: Product) {
    if (product.stock === 0) {
      alert("Produk habis. Tambahkan stok terlebih dahulu.");
      return;
    }

    setProducts((current) =>
      current.map((p) =>
        p.id === product.id
          ? { ...p, status: p.status === "Aktif" ? "Nonaktif" : "Aktif" }
          : p
      )
    );
    setActionId(null);
  }

  return (
    <div className="min-h-screen bg-[#f1f8f1] text-[#254b35] md:flex">
      <aside className="hidden w-[230px] shrink-0 border-r border-[#e0eae0] bg-white md:flex md:flex-col">
        <div className="border-b border-[#edf1ed] px-6 py-7">
          <div className="mb-5 text-xl font-black tracking-tight text-[#24583a]">
            🌿 yumrush
          </div>
          <span className="rounded-full bg-[#e1f2e4] px-3 py-1.5 text-[11px] font-bold text-[#38734d]">
            SELLER CENTER
          </span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {menuItems.map((item) => {
            const active = item.href === "/seller/products";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#dff1e2] text-[#245b39]"
                    : "text-[#617268] hover:bg-[#f1f7f1]"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#edf1ed] px-5 py-6 text-xs font-semibold text-[#58715f]">
          <Link href="/" className="block hover:text-[#1d6b3d]">
            ← Kembali ke Customer
          </Link>
          <p className="mt-7">Kemitraan & pilihan POV</p>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-[#e3ece3] bg-white px-4 py-4 sm:px-7">
          <div className="text-xs font-medium text-[#718078] sm:text-sm">
            Seller Center <span className="mx-2">/</span> Produk & Stok
          </div>
          <div className="flex items-center gap-2 text-xs sm:gap-3 sm:text-sm">
            <span className="rounded-full bg-[#f0f4f0] px-2.5 py-1 text-[#66746b]">
              Mode prototipe
            </span>
            <span className="font-bold text-[#315b40]">Roti Pagi</span>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Produk & Stok
            </h1>
            <Link
              href="/seller"
              className="text-sm font-semibold text-[#487253] hover:underline md:hidden"
            >
              ← Beranda Seller
            </Link>
          </div>

          <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[
              { label: "Total produk", value: products.length, icon: "⬡" },
              { label: "Aktif", value: activeCount, icon: "✓" },
              { label: "Habis", value: soldOutCount, icon: "○" },
              { label: "Nonaktif", value: inactiveCount, icon: "⊘" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#e8eee8] bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#e7f4e9] text-lg font-bold text-[#477554]">
                  {item.icon}
                </div>
                <p className="text-xs font-medium text-[#718078] sm:text-sm">
                  {item.label}
                </p>
                <p className="mt-1 text-2xl font-bold text-[#28563a]">
                  {item.value}
                </p>
              </div>
            ))}
          </section>

          <section className="overflow-visible rounded-2xl border border-[#e4ebe4] bg-white shadow-sm">
            <div className="grid gap-4 border-b border-[#edf1ed] p-4 lg:grid-cols-[minmax(200px,1fr)_150px_auto] lg:items-end">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold text-[#53685a]">
                  Cari produk
                </span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Nama produk"
                  className="w-full rounded-xl border border-[#dce5dc] px-3 py-3 text-sm text-[#294b35] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#548363] focus:ring-2 focus:ring-[#e2f1e5]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-semibold text-[#53685a]">
                  Status
                </span>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full rounded-xl border border-[#dce5dc] bg-white px-3 py-3 text-sm outline-none focus:border-[#548363]"
                >
                  <option>Semua</option>
                  <option>Aktif</option>
                  <option>Habis</option>
                  <option>Nonaktif</option>
                </select>
              </label>

              <button
                onClick={openAddModal}
                className="rounded-xl bg-[#245d3a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#19492c]"
              >
                + Tambah Produk
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#f0f7f0] text-xs font-bold text-[#52695a]">
                  <tr>
                    <th className="px-4 py-4">Produk</th>
                    <th className="px-4 py-4">Harga normal</th>
                    <th className="px-4 py-4">Harga diskon</th>
                    <th className="px-4 py-4">Stok</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-4 py-4">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#edf1ed]">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-[#fbfdfb]">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f4eee5] text-2xl">
                            {product.emoji}
                          </div>
                          <span className="font-bold text-[#354c3b]">
                            {product.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#66736a]">
                        {formatRupiah(product.normalPrice)}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-bold text-[#405b47]">
                          {formatRupiah(product.discountPrice)}
                        </p>
                        <p className="text-xs text-[#879188]">
                          -{product.discount}%
                        </p>
                      </td>
                      <td className="px-4 py-3 font-medium">{product.stock}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            product.status === "Aktif"
                              ? "bg-[#e2f3e5] text-[#39724a]"
                              : product.status === "Habis"
                              ? "bg-[#f0f2f0] text-[#68736b]"
                              : "bg-[#f0f2f0] text-[#68736b]"
                          }`}
                        >
                          {product.status}
                        </span>
                      </td>
                      <td className="relative px-4 py-3">
                        <button
                          onClick={() =>
                            setActionId(actionId === product.id ? null : product.id)
                          }
                          className="rounded-lg px-2 py-2 font-bold text-[#28623d] hover:bg-[#edf5ed]"
                        >
                          ▸ Aksi
                        </button>
                        {actionId === product.id && (
                          <div className="absolute right-4 top-12 z-20 w-40 rounded-xl border border-[#e2e9e2] bg-white p-1 shadow-lg">
                            <button
                              onClick={() => openEditModal(product)}
                              className="w-full rounded-lg px-3 py-2 text-left text-xs font-semibold hover:bg-[#f0f7f0]"
                            >
                              ✎ Edit produk
                            </button>
                            <button
                              onClick={() => toggleStatus(product)}
                              className="w-full rounded-lg px-3 py-2 text-left text-xs font-semibold hover:bg-[#f0f7f0]"
                            >
                              {product.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"}
                            </button>
                            <button
                              onClick={() => deleteProduct(product.id)}
                              className="w-full rounded-lg px-3 py-2 text-left text-xs font-semibold text-red-600 hover:bg-red-50"
                            >
                              Hapus produk
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}

                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-sm text-[#89958c]">
                        Produk tidak ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-[#edf1ed] px-4 py-3 text-xs text-[#879188]">
              Menampilkan {filteredProducts.length} dari {products.length} produk
            </div>
          </section>

          <p className="mt-4 text-xs text-[#7d8d80]">
            Yumrush Seller Center · Data simulasi pada halaman ini. Perubahan
            produk hanya tersimpan sementara selama halaman digunakan.
          </p>
        </div>
      </main>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#28563a]">
                {editingId !== null ? "Edit Produk" : "Tambah Produk"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg px-3 py-1 text-xl text-[#77847a] hover:bg-[#f0f5f0]"
                aria-label="Tutup"
              >
                ×
              </button>
            </div>

            <form onSubmit={saveProduct} className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#52695a]">
                  Nama produk
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Contoh: Croissant Rescue Box"
                  className="w-full rounded-xl border border-[#dce5dc] px-3 py-3 text-sm outline-none focus:border-[#548363]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#52695a]">
                  Ikon produk
                </span>
                <select
                  value={form.emoji}
                  onChange={(e) => setForm({ ...form, emoji: e.target.value })}
                  className="w-full rounded-xl border border-[#dce5dc] bg-white px-3 py-3 text-sm"
                >
                  <option value="🥐">🥐 Croissant</option>
                  <option value="🥯">🥯 Roti</option>
                  <option value="🧁">🧁 Kue</option>
                  <option value="🍫">🍫 Dessert</option>
                  <option value="☕">☕ Minuman</option>
                  <option value="🍞">🍞 Bakery</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-[#52695a]">
                    Harga normal (Rp)
                  </span>
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.normalPrice}
                    onChange={(e) => setForm({ ...form, normalPrice: e.target.value })}
                    placeholder="64000"
                    className="w-full min-w-0 rounded-xl border border-[#dce5dc] px-3 py-3 text-sm outline-none focus:border-[#548363]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-[#52695a]">
                    Harga diskon (Rp)
                  </span>
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.discountPrice}
                    onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
                    placeholder="32000"
                    className="w-full min-w-0 rounded-xl border border-[#dce5dc] px-3 py-3 text-sm outline-none focus:border-[#548363]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#52695a]">
                  Jumlah stok
                </span>
                <input
                  required
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  placeholder="10"
                  className="w-full rounded-xl border border-[#dce5dc] px-3 py-3 text-sm outline-none focus:border-[#548363]"
                />
              </label>

              <div className="flex flex-col-reverse gap-2 pt-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#dce5dc] px-5 py-3 text-sm font-semibold text-[#52695a] hover:bg-[#f5f8f5]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#245d3a] px-5 py-3 text-sm font-bold text-white hover:bg-[#19492c]"
                >
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
