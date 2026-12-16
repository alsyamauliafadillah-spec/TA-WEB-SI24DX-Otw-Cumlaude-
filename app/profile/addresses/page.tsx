
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Address = {
  id: number;
  name: string;
  address: string;
  isPrimary: boolean;
};

const initialAddresses: Address[] = [
  {
    id: 1,
    name: "Rumah",
    address: "Jl. Melati No. 12, Sukarame, Bandar Lampung",
    isPrimary: true,
  },
  {
    id: 2,
    name: "Kampus",
    address: "Jl. Z.A. Pagar Alam No. 93, Labuhan Ratu, Bandar Lampung",
    isPrimary: false,
  },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("yumrush-addresses");

    if (saved) {
      try {
        setAddresses(JSON.parse(saved));
      } catch {
        setAddresses(initialAddresses);
      }
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("yumrush-addresses", JSON.stringify(addresses));
    }
  }, [addresses, loaded]);

  function setPrimary(id: number) {
    setAddresses((current) =>
      current.map((item) => ({
        ...item,
        isPrimary: item.id === id,
      }))
    );
  }

  function editAddress(item: Address) {
    const name = prompt("Nama alamat:", item.name);
    if (name === null || !name.trim()) return;

    const address = prompt("Detail alamat:", item.address);
    if (address === null || !address.trim()) return;

    setAddresses((current) =>
      current.map((addressItem) =>
        addressItem.id === item.id
          ? { ...addressItem, name: name.trim(), address: address.trim() }
          : addressItem
      )
    );
  }

  function addAddress() {
    const name = prompt("Masukkan nama alamat:");
    if (name === null || !name.trim()) return;

    const address = prompt("Masukkan detail alamat:");
    if (address === null || !address.trim()) return;

    setAddresses((current) => [
      ...current,
      {
        id: Date.now(),
        name: name.trim(),
        address: address.trim(),
        isPrimary: current.length === 0,
      },
    ]);
  }

  function deleteAddress(id: number) {
    const target = addresses.find((item) => item.id === id);
    if (!target) return;

    if (!confirm(`Hapus alamat ${target.name}?`)) return;

    setAddresses((current) => {
      const remaining = current.filter((item) => item.id !== id);

      if (target.isPrimary && remaining.length > 0) {
        remaining[0] = { ...remaining[0], isPrimary: true };
      }

      return remaining;
    });
  }

  return (
    <main className="min-h-screen bg-[#fffaf5] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex items-center justify-between">
          <Link
            href="/profile"
            className="text-sm text-[#777] hover:text-[#f47b35]"
          >
            ← Kembali
          </Link>

          <Link href="/" className="text-xl font-extrabold text-[#f47b35]">
            🛒yumrush
          </Link>
        </header>

        <h1 className="mb-6 text-2xl font-bold text-[#292929]">
          Alamat Saya
        </h1>

        <div className="space-y-4">
          {addresses.map((item) => (
            <section
              key={item.id}
              className="rounded-2xl border border-[#eee5dc] bg-white p-5 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">⌖</span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-bold text-[#292929]">
                      {item.name}
                    </h2>

                    {item.isPrimary && (
                      <span className="rounded-full bg-[#fff0e5] px-3 py-1 text-xs font-semibold text-[#ed7937]">
                        Alamat Utama
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-6 text-[#777]">
                    {item.address}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => editAddress(item)}
                      className="text-sm font-semibold text-[#f47b35] hover:underline"
                    >
                      Edit
                    </button>

                    {!item.isPrimary && (
                      <button
                        onClick={() => setPrimary(item.id)}
                        className="text-sm font-semibold text-[#555] hover:text-[#f47b35]"
                      >
                        Jadikan alamat utama
                      </button>
                    )}

                    <button
                      onClick={() => deleteAddress(item.id)}
                      className="ml-auto text-sm text-red-500 hover:text-red-700"
                    >
                      Hapus ×
                    </button>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <button
          onClick={addAddress}
          className="mt-6 w-full rounded-2xl border-2 border-dashed border-[#f2a36f] bg-white py-4 font-semibold text-[#f47b35] transition hover:bg-[#fff4eb]"
        >
          + Tambah Alamat Baru
        </button>
      </div>
    </main>
  );
}
