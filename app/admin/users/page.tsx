
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type UserStatus = "Aktif" | "Nonaktif";

type User = {
  id: number;
  name: string;
  contact: string;
  type: "Customer" | "Seller";
  date: string;
  status: UserStatus;
  reason?: string;
};

const initialUsers: User[] = [
  { id: 1, name: "Nazwa Tsabitha", contact: "nazwa@example.com", type: "Customer", date: "12 Des 2026", status: "Aktif" },
  { id: 2, name: "Raka Mahendra", contact: "0812 3300 201", type: "Customer", date: "11 Des 2026", status: "Aktif" },
  { id: 3, name: "Dina Safira", contact: "dina@example.com", type: "Customer", date: "10 Des 2026", status: "Aktif" },
  { id: 4, name: "Aditya Putra", contact: "0812 3300 203", type: "Customer", date: "9 Des 2026", status: "Aktif" },
  { id: 5, name: "Sarah Amelia", contact: "sarah@example.com", type: "Customer", date: "8 Des 2026", status: "Aktif" },
  { id: 6, name: "Bimo Prasetya", contact: "0812 3300 205", type: "Customer", date: "7 Des 2026", status: "Nonaktif", reason: "Pemeriksaan laporan pembayaran" },
  { id: 7, name: "Kopi Halaman", contact: "seller1@yumrush.demo", type: "Seller", date: "11 Nov 2026", status: "Aktif" },
  { id: 8, name: "Roti Pagi", contact: "seller2@yumrush.demo", type: "Seller", date: "10 Nov 2026", status: "Aktif" },
  { id: 9, name: "Dapur Kemiling", contact: "seller3@yumrush.demo", type: "Seller", date: "9 Nov 2026", status: "Aktif" },
  { id: 10, name: "Saji Senja", contact: "maya@saji.demo", type: "Seller", date: "16 Des 2026", status: "Nonaktif" },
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

export default function AdminUsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [selected, setSelected] = useState<User | null>(null);
  const [notice, setNotice] = useState("");

  const filteredUsers = useMemo(() => {
    const keyword = search.toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(keyword) ||
        user.contact.toLowerCase().includes(keyword);

      const matchesFilter =
        filter === "Semua" ||
        user.status === filter ||
        user.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [users, search, filter]);

  function toggleStatus(user: User) {
    const nextStatus: UserStatus =
      user.status === "Aktif" ? "Nonaktif" : "Aktif";

    setUsers((current) =>
      current.map((item) =>
        item.id === user.id ? { ...item, status: nextStatus, reason: undefined } : item
      )
    );

    setNotice(`${user.name} sekarang berstatus ${nextStatus}.`);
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
                href === "/admin/users"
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
            <h1 className="mt-1 text-xl font-bold">Manajemen Pengguna</h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setNotice("Tidak ada notifikasi baru.")}
              className="rounded-xl border border-[#dce5e2] bg-white px-4 py-2.5 text-[11px] font-semibold shadow-sm"
            >
              Notifikasi <span className="ml-1 text-amber-600">2</span>
            </button>
            <span className="hidden text-xs font-bold sm:block">Admin Rahma</span>
          </div>
        </header>

        {notice && (
          <div className="mb-4 flex items-center justify-between rounded-xl bg-[#e1f2e5] p-3 text-xs text-[#39734b]">
            {notice}
            <button onClick={() => setNotice("")} className="ml-3 font-bold">×</button>
          </div>
        )}

        <section className="overflow-hidden rounded-2xl border border-[#e3ebe8] bg-white shadow-sm">
          <div className="grid gap-4 p-4 sm:grid-cols-[1fr_160px] sm:items-end sm:p-5">
            <label className="text-[11px] font-semibold text-[#526a65]">
              Cari pengguna
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Nama, email, atau telepon"
                className="mt-1.5 block w-full rounded-xl border border-[#dce5e2] px-3 py-2.5 text-xs font-normal outline-none focus:border-[#39877b]"
              />
            </label>

            <label className="text-[11px] font-semibold text-[#526a65]">
              Filter
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="mt-1.5 block w-full rounded-xl border border-[#dce5e2] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#39877b]"
              >
                <option>Semua</option>
                <option>Aktif</option>
                <option>Nonaktif</option>
                <option>Customer</option>
                <option>Seller</option>
              </select>
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[10px]">
              <thead className="bg-[#edf4f3] text-[#526a65]">
                <tr>
                  {["Nama pengguna", "Kontak", "Jenis akun", "Tanggal daftar", "Status", "Tindakan"].map((heading) => (
                    <th key={heading} className="px-3 py-4 first:pl-5">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-t border-[#edf1ef] hover:bg-[#fafcfb]">
                    <td className="px-3 py-4 pl-5 font-bold">{user.name}</td>
                    <td className="px-3 py-4 text-[#697d78]">{user.contact}</td>
                    <td className="px-3 py-4 text-[#697d78]">{user.type}</td>
                    <td className="px-3 py-4 text-[#697d78]">{user.date}</td>
                    <td className="px-3 py-4">
                      <div>
                        <span className={`inline-block rounded-full px-2 py-1 text-[9px] font-bold ${
                          user.status === "Aktif"
                            ? "bg-[#e1f2e5] text-[#47845a]"
                            : "bg-[#fbe7e5] text-[#b56c65]"
                        }`}>
                          {user.status}
                        </span>
                        {user.reason && (
                          <p className="mt-1 max-w-[130px] text-[9px] text-[#879691]">
                            {user.reason}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setSelected(user)}
                          className="rounded-xl border border-[#dce5e2] px-3 py-2.5 font-bold text-[#315c54] hover:bg-[#edf5f2]"
                        >
                          Detail
                        </button>
                        <button
                          onClick={() => toggleStatus(user)}
                          className="rounded-xl border border-[#dce5e2] px-3 py-2.5 font-bold text-[#315c54] hover:bg-[#edf5f2]"
                        >
                          {user.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-[#82918d]">
                      Pengguna tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#edf1ef] px-5 py-3 text-[10px] text-[#91a09c]">
            Menampilkan {filteredUsers.length} dari {users.length} pengguna.
          </div>
        </section>

        <p className="mt-5 text-center text-[9px] text-[#9aa9a5]">
          Data simulasi Yumrush · Belum terhubung dengan sistem akun asli.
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
                <p className="text-[9px] font-bold tracking-widest text-[#82938f]">
                  DETAIL PENGGUNA
                </p>
                <h2 className="mt-2 text-lg font-bold">{selected.name}</h2>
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
                ["Nama pengguna", selected.name],
                ["Kontak", selected.contact],
                ["Jenis akun", selected.type],
                ["Tanggal daftar", selected.date],
                ["Status akun", selected.status],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[10px] text-[#879691]">{label}</p>
                  <p className="mt-1 font-semibold text-[#38534d]">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setSelected(null)}
                className="rounded-xl border border-[#dce5e2] px-4 py-2.5 text-xs font-bold text-[#526a65]"
              >
                Tutup
              </button>
              <button
                onClick={() => toggleStatus(selected)}
                className="rounded-xl bg-[#176b5e] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#10564c]"
              >
                {selected.status === "Aktif" ? "Nonaktifkan akun" : "Aktifkan akun"}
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
