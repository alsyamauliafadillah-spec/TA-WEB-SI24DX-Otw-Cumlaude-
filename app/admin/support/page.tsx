
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Ticket = {
  id: string;
  name: string;
  role: string;
  category: string;
  subject: string;
  date: string;
  status: "Menunggu" | "Diproses" | "Selesai";
  priority: "Normal" | "Tinggi";
  message: string;
};

const initialTickets: Ticket[] = [
  {
    id: "YH-1021",
    name: "Andi Pratama",
    role: "Customer",
    category: "Pesanan",
    subject: "Pesanan belum diterima",
    date: "17 Des 2026",
    status: "Menunggu",
    priority: "Tinggi",
    message:
      "Saya sudah melakukan pembayaran, tetapi pesanan belum diterima. Mohon bantu periksa status pesanan saya.",
  },
  {
    id: "YH-1022",
    name: "Rina Amelia",
    role: "Seller",
    category: "Pembayaran",
    subject: "Dana belum masuk",
    date: "17 Des 2026",
    status: "Diproses",
    priority: "Tinggi",
    message:
      "Pesanan sudah selesai, tetapi dana penjualan belum muncul pada saldo saya.",
  },
  {
    id: "YH-1023",
    name: "Dimas Saputra",
    role: "Customer",
    category: "Akun",
    subject: "Kesulitan masuk akun",
    date: "16 Des 2026",
    status: "Selesai",
    priority: "Normal",
    message:
      "Saya mengalami kesulitan saat masuk ke akun Yumrush. Sekarang sudah bisa setelah dibantu.",
  },
  {
    id: "YH-1024",
    name: "Siti Rahma",
    role: "Customer",
    category: "Produk",
    subject: "Informasi produk tidak sesuai",
    date: "16 Des 2026",
    status: "Menunggu",
    priority: "Normal",
    message:
      "Deskripsi produk yang saya terima berbeda dengan informasi yang ditampilkan di aplikasi.",
  },
  {
    id: "YH-1025",
    name: "Budi Santoso",
    role: "Seller",
    category: "Teknis",
    subject: "Produk gagal diunggah",
    date: "15 Des 2026",
    status: "Diproses",
    priority: "Normal",
    message:
      "Saya tidak bisa mengunggah produk surplus baru. Mohon bantu periksa kendala teknisnya.",
  },
];

const statusStyle: Record<string, string> = {
  Menunggu: "bg-amber-50 text-amber-700",
  Diproses: "bg-blue-50 text-blue-700",
  Selesai: "bg-emerald-50 text-emerald-700",
};

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState(initialTickets);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [selected, setSelected] = useState<Ticket | null>(null);
  const [reply, setReply] = useState("");

  const filtered = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchSearch =
        ticket.id.toLowerCase().includes(search.toLowerCase()) ||
        ticket.name.toLowerCase().includes(search.toLowerCase()) ||
        ticket.subject.toLowerCase().includes(search.toLowerCase());

      const matchFilter =
        filter === "Semua" || ticket.status === filter;

      return matchSearch && matchFilter;
    });
  }, [tickets, search, filter]);

  const counts = {
    total: tickets.length,
    waiting: tickets.filter((t) => t.status === "Menunggu").length,
    process: tickets.filter((t) => t.status === "Diproses").length,
    done: tickets.filter((t) => t.status === "Selesai").length,
  };

  function updateStatus(id: string, status: Ticket["status"]) {
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === id ? { ...ticket, status } : ticket
      )
    );

    setSelected((current) =>
      current && current.id === id
        ? { ...current, status }
        : current
    );
  }

  function sendReply() {
    if (!reply.trim()) return;
    alert("Balasan berhasil disiapkan dalam simulasi.");
    setReply("");
  }

  return (
    <div className="min-h-screen bg-[#f5f8f8] text-slate-800 md:flex">
      <aside className="w-full shrink-0 border-b border-slate-200 bg-white md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="border-b border-slate-100 px-6 py-6">
          <Link href="/admin" className="text-2xl font-black tracking-tight text-teal-700">
            yumrush<span className="text-orange-500">.</span>
          </Link>
          <p className="mt-1 text-xs text-slate-400">ADMIN CENTER</p>
        </div>

        <nav className="flex gap-1 overflow-x-auto p-3 md:block md:space-y-1">
          {[
            ["Dashboard", "/admin"],
            ["Verifikasi Seller", "/admin/verification"],
            ["Manajemen Pengguna", "/admin/users"],
            ["Manajemen Produk", "/admin/products"],
            ["Manajemen Pesanan", "/admin/orders"],
            ["Keuangan", "/admin/finance"],
            ["Laporan", "/admin/reports"],
            ["Pengaduan & Bantuan", "/admin/support"],
            ["Pengaturan", "/admin/settings"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`block shrink-0 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-medium ${
                href === "/admin/support"
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-500 hover:bg-slate-50 hover:text-teal-700"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-slate-400">Admin Center / Pengaduan</p>
              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                Pengaduan & Bantuan
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Pantau laporan dan bantu menyelesaikan kendala pengguna Yumrush.
              </p>
            </div>
            <div className="w-fit rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500">
              Admin Platform
            </div>
          </div>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Total Pengaduan",
                value: counts.total,
                color: "text-slate-800",
                icon: "▤",
              },
              {
                label: "Menunggu",
                value: counts.waiting,
                color: "text-amber-600",
                icon: "◷",
              },
              {
                label: "Sedang Diproses",
                value: counts.process,
                color: "text-blue-600",
                icon: "↻",
              },
              {
                label: "Selesai",
                value: counts.done,
                color: "text-emerald-600",
                icon: "✓",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <span className={`text-xl ${item.color}`}>{item.icon}</span>
                </div>
                <p className={`mt-3 text-3xl font-bold ${item.color}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </section>

          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="font-bold">Daftar Pengaduan</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Lihat dan pantau laporan dari customer maupun seller.
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari ID, nama, atau laporan..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-teal-500 sm:w-64"
                />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-teal-500"
                >
                  <option>Semua</option>
                  <option>Menunggu</option>
                  <option>Diproses</option>
                  <option>Selesai</option>
                </select>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead>
                  <tr className="border-y border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                    <th className="px-3 py-4 font-semibold">ID Laporan</th>
                    <th className="px-3 py-4 font-semibold">Pelapor</th>
                    <th className="px-3 py-4 font-semibold">Kategori</th>
                    <th className="px-3 py-4 font-semibold">Subjek</th>
                    <th className="px-3 py-4 font-semibold">Tanggal</th>
                    <th className="px-3 py-4 font-semibold">Prioritas</th>
                    <th className="px-3 py-4 font-semibold">Status</th>
                    <th className="px-3 py-4 font-semibold">Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((ticket) => (
                    <tr
                      key={ticket.id}
                      className="border-b border-slate-50 hover:bg-slate-50"
                    >
                      <td className="px-3 py-4 font-semibold text-teal-700">
                        {ticket.id}
                      </td>
                      <td className="px-3 py-4">
                        <p className="font-medium">{ticket.name}</p>
                        <p className="mt-1 text-xs text-slate-400">{ticket.role}</p>
                      </td>
                      <td className="px-3 py-4 text-slate-500">{ticket.category}</td>
                      <td className="px-3 py-4 font-medium">{ticket.subject}</td>
                      <td className="px-3 py-4 text-slate-500">{ticket.date}</td>
                      <td className="px-3 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            ticket.priority === "Tinggi"
                              ? "bg-red-50 text-red-600"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {ticket.priority}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[ticket.status]}`}
                        >
                          {ticket.status}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <button
                          onClick={() => {
                            setSelected(ticket);
                            setReply("");
                          }}
                          className="rounded-lg bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700 hover:bg-teal-100"
                        >
                          Lihat Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-slate-400">
                        Tidak ada pengaduan yang ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
            <strong>Catatan:</strong> Data pengaduan dan perubahan status pada
            halaman ini masih berupa simulasi. Balasan belum dikirim ke pengguna
            dan belum tersimpan ke database.
          </div>
        </div>
      </main>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-3 sm:p-6">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-600">
                  Detail Pengaduan
                </p>
                <h2 className="mt-1 text-xl font-bold">{selected.subject}</h2>
                <p className="mt-1 text-sm text-slate-400">{selected.id}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg px-3 py-1 text-xl text-slate-400 hover:bg-slate-100"
                aria-label="Tutup detail"
              >
                ×
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4 text-sm">
              <div>
                <p className="text-xs text-slate-400">Pelapor</p>
                <p className="mt-1 font-semibold">{selected.name}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Jenis Pengguna</p>
                <p className="mt-1 font-semibold">{selected.role}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Kategori</p>
                <p className="mt-1 font-semibold">{selected.category}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Tanggal</p>
                <p className="mt-1 font-semibold">{selected.date}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm font-semibold">Isi Pengaduan</p>
              <p className="mt-2 rounded-xl border border-slate-100 p-4 text-sm leading-6 text-slate-600">
                {selected.message}
              </p>
            </div>

            <div className="mt-5">
              <label className="text-sm font-semibold">Status Penanganan</label>
              <select
                value={selected.status}
                onChange={(e) =>
                  updateStatus(selected.id, e.target.value as Ticket["status"])
                }
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-500"
              >
                <option>Menunggu</option>
                <option>Diproses</option>
                <option>Selesai</option>
              </select>
            </div>

            <div className="mt-5">
              <label className="text-sm font-semibold">Balasan Admin</label>
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Tulis tanggapan untuk pengaduan ini..."
                rows={4}
                className="mt-2 w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-teal-500"
              />
              <p className="mt-1 text-xs text-slate-400">
                Balasan hanya simulasi dan belum dikirim ke pelapor.
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                onClick={() => setSelected(null)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Tutup
              </button>
              <button
                onClick={sendReply}
                disabled={!reply.trim()}
                className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Siapkan Balasan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
