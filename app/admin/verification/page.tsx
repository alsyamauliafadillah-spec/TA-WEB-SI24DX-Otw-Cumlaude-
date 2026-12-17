
"use client";

import { useState } from "react";
import Link from "next/link";

type Status = "Menunggu verifikasi" | "Disetujui" | "Perlu revisi" | "Ditolak";

type Seller = {
  id: number;
  owner: string;
  store: string;
  category: string;
  address: string;
  phone: string;
  date: string;
  status: Status;
};

const initialSellers: Seller[] = [
  {
    id: 1,
    owner: "Maya Lestari",
    store: "Saji Senja",
    category: "Restoran - makanan rumahan",
    address: "Jl. Pagar Alam, Bandar Lampung",
    phone: "081233001101",
    date: "16 Des 2026",
    status: "Menunggu verifikasi",
  },
  {
    id: 2,
    owner: "Fajar Nugraha",
    store: "Roti Kita",
    category: "Bakery - roti dan pastry",
    address: "Jl. Sultan Agung, Bandar Lampung",
    phone: "081233001102",
    date: "14 Des 2026",
    status: "Perlu revisi",
  },
  {
    id: 3,
    owner: "Lina Hartati",
    store: "Dapur Ibu Lina",
    category: "Katering - makanan siap santap",
    address: "Jl. Diponegoro, Bandar Lampung",
    phone: "081233001103",
    date: "11 Des 2026",
    status: "Disetujui",
  },
  {
    id: 4,
    owner: "Reza Mahardika",
    store: "Jajan Reza",
    category: "Snack - makanan ringan",
    address: "Bandar Lampung",
    phone: "081233001104",
    date: "9 Des 2026",
    status: "Ditolak",
  },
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

const statusStyle: Record<Status, string> = {
  "Menunggu verifikasi": "bg-[#e5eff4] text-[#527486]",
  Disetujui: "bg-[#e1f2e5] text-[#47845a]",
  "Perlu revisi": "bg-[#fff0dc] text-[#a87536]",
  Ditolak: "bg-[#fbe7e5] text-[#b56c65]",
};

export default function VerificationPage() {
  const [sellers, setSellers] = useState(initialSellers);
  const [filter, setFilter] = useState("Semua");
  const [selected, setSelected] = useState<Seller | null>(null);
  const [message, setMessage] = useState("");

  const filtered = sellers.filter(
    (seller) => filter === "Semua" || seller.status === filter
  );

  const counts = {
    waiting: sellers.filter((s) => s.status === "Menunggu verifikasi").length,
    approved: sellers.filter((s) => s.status === "Disetujui").length,
    revision: sellers.filter((s) => s.status === "Perlu revisi").length,
    rejected: sellers.filter((s) => s.status === "Ditolak").length,
  };

  function changeStatus(status: Status) {
    if (!selected) return;

    setSellers((current) =>
      current.map((seller) =>
        seller.id === selected.id ? { ...seller, status } : seller
      )
    );

    setMessage(`${selected.store} berhasil diperbarui menjadi ${status}.`);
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
                href === "/admin/verification"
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
            <h1 className="mt-1 text-xl font-bold">Verifikasi Seller</h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setMessage("Tidak ada notifikasi baru.")}
              className="rounded-xl border border-[#dce5e2] bg-white px-4 py-2.5 text-[11px] font-semibold shadow-sm"
            >
              Notifikasi <span className="ml-1 text-amber-600">2</span>
            </button>
            <span className="hidden text-xs font-bold sm:block">Admin Rahma</span>
          </div>
        </header>

        {message && (
          <div className="mb-4 flex items-center justify-between rounded-xl bg-[#e1f2e5] p-3 text-xs text-[#39734b]">
            {message}
            <button onClick={() => setMessage("")} className="ml-3 font-bold">
              ×
            </button>
          </div>
        )}

        <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {[
            { label: "Menunggu verifikasi", value: counts.waiting, color: "#e9c995" },
            { label: "Disetujui", value: counts.approved, color: "#a8d4ae" },
            { label: "Perlu revisi", value: counts.revision, color: "#efd19c" },
            { label: "Ditolak", value: counts.rejected, color: "#b9d7e6" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#e5ece9] bg-white p-4 shadow-sm sm:p-5"
            >
              <div
                className="mb-3 h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <p className="text-[11px] font-medium text-[#788b85]">
                {item.label}
              </p>
              <p className="mt-1 text-xl font-bold">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#e3ebe8] bg-white shadow-sm">
          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <h2 className="text-sm font-bold">Daftar pengajuan</h2>
              <p className="mt-1 text-[10px] text-[#879691]">
                Keputusan akan langsung tampil pada status Seller.
              </p>
            </div>

            <label className="text-[11px] font-semibold text-[#526a65]">
              Kelompok status
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="mt-1 block w-full min-w-[190px] rounded-xl border border-[#dce5e2] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#39877b]"
              >
                <option>Semua</option>
                <option>Menunggu verifikasi</option>
                <option>Disetujui</option>
                <option>Perlu revisi</option>
                <option>Ditolak</option>
              </select>
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-[10px]">
              <thead className="bg-[#edf4f3] text-[#526a65]">
                <tr>
                  {[
                    "Pemilik / toko",
                    "Kategori usaha",
                    "Alamat",
                    "Telepon",
                    "Tanggal pengajuan",
                    "Status",
                    "Aksi",
                  ].map((heading) => (
                    <th key={heading} className="px-3 py-4 first:pl-5">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filtered.map((seller) => (
                  <tr
                    key={seller.id}
                    className="border-t border-[#edf1ef] hover:bg-[#fafcfb]"
                  >
                    <td className="px-3 py-4 pl-5">
                      <p className="font-bold">{seller.owner}</p>
                      <p className="mt-1 text-[#82918d]">{seller.store}</p>
                    </td>
                    <td className="px-3 py-4 text-[#697d78]">{seller.category}</td>
                    <td className="max-w-[150px] px-3 py-4 text-[#697d78]">{seller.address}</td>
                    <td className="px-3 py-4 text-[#697d78]">{seller.phone}</td>
                    <td className="px-3 py-4 text-[#697d78]">{seller.date}</td>
                    <td className="px-3 py-4">
                      <span className={`inline-block rounded-full px-2 py-1.5 text-[9px] font-bold ${statusStyle[seller.status]}`}>
                        {seller.status}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <button
                        onClick={() => setSelected(seller)}
                        className="rounded-xl border border-[#dce5e2] px-3 py-2.5 font-bold text-[#315c54] hover:bg-[#edf5f2]"
                      >
                        Buka detail
                      </button>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-10 text-center text-[#82918d]">
                      Belum ada pengajuan pada status ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#edf1ef] px-5 py-3 text-[10px] text-[#91a09c]">
            Menampilkan {filtered.length} dari {sellers.length} pengajuan seller.
          </div>
        </section>

        <p className="mt-5 text-center text-[9px] text-[#9aa9a5]">
          Data simulasi Yumrush · Belum terhubung dengan sistem verifikasi asli.
        </p>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102c29]/50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[9px] font-bold tracking-widest text-[#82938f]">
                  DETAIL PENGAJUAN SELLER
                </p>
                <h2 className="mt-2 text-lg font-bold">{selected.store}</h2>
                <p className="mt-1 text-xs text-[#82938f]">{selected.owner}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg px-2 text-xl text-[#82938f] hover:bg-[#f1f6f5]"
              >
                ×
              </button>
            </div>

            <div className="mt-5 space-y-4 rounded-xl bg-[#f3f7f5] p-4 text-xs">
              {[
                ["Nama pemilik", selected.owner],
                ["Nama toko", selected.store],
                ["Kategori usaha", selected.category],
                ["Alamat", selected.address],
                ["Nomor telepon", selected.phone],
                ["Tanggal pengajuan", selected.date],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[10px] text-[#879691]">{label}</p>
                  <p className="mt-1 font-semibold text-[#38534d]">{value}</p>
                </div>
              ))}

              <div>
                <p className="text-[10px] text-[#879691]">Status saat ini</p>
                <span className={`mt-1 inline-block rounded-full px-2 py-1 ${statusStyle[selected.status]}`}>
                  {selected.status}
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                onClick={() => changeStatus("Ditolak")}
                className="rounded-xl border border-rose-200 px-3 py-2.5 text-[11px] font-bold text-rose-700 hover:bg-rose-50"
              >
                Tolak
              </button>
              <button
                onClick={() => changeStatus("Perlu revisi")}
                className="rounded-xl border border-amber-200 px-3 py-2.5 text-[11px] font-bold text-amber-700 hover:bg-amber-50"
              >
                Minta revisi
              </button>
              <button
                onClick={() => changeStatus("Disetujui")}
                className="rounded-xl bg-[#176b5e] px-3 py-2.5 text-[11px] font-bold text-white hover:bg-[#10564c]"
              >
                Setujui seller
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
