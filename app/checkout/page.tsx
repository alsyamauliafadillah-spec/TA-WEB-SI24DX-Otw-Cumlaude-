
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type CartItem = {
  id: string;
  name: string;
  store?: string;
  price: number;
  quantity: number;
  contents?: string;
  image?: string;
};

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

// Pola QR ilustrasi untuk tampilan prototype, bukan QR pembayaran asli.
const qrPattern = Array.from({ length: 29 }, (_, row) =>
  Array.from({ length: 29 }, (_, col) => {
    const inFinder = (startRow: number, startCol: number) => {
      const r = row - startRow;
      const c = col - startCol;

      if (r < 0 || r > 6 || c < 0 || c > 6) return null;

      return (
        r === 0 ||
        r === 6 ||
        c === 0 ||
        c === 6 ||
        (r >= 2 && r <= 4 && c >= 2 && c <= 4)
      );
    };

    const topLeft = inFinder(0, 0);
    const topRight = inFinder(0, 22);
    const bottomLeft = inFinder(22, 0);

    if (topLeft !== null) return topLeft;
    if (topRight !== null) return topRight;
    if (bottomLeft !== null) return bottomLeft;

    return (row * 13 + col * 7 + row * col) % 5 < 2;
  })
);

export default function CheckoutPage() {
  const router = useRouter();

  const [items, setItems] = useState<CartItem[]>([]);
  const [orderMethod, setOrderMethod] = useState<"pickup" | "delivery">("pickup");
  const [payment, setPayment] = useState<"cod" | "qris">("cod");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("yumrush-cart");

      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        setItems(Array.isArray(parsed) ? parsed : []);
      }
    } catch {
      setItems([]);
    }
  }, []);

  const subtotal = items.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  const discount = Math.round(subtotal * 0.5);
  const serviceFee = 1000;
  const deliveryFee = orderMethod === "delivery" ? 5000 : 0;
  const total = subtotal - discount + serviceFee + deliveryFee;

  const handleOrder = () => {
    if (items.length === 0) {
      alert("Keranjang kamu masih kosong.");
      return;
    }

    if (orderMethod === "delivery" && !address.trim()) {
      alert("Masukkan alamat pengantaran terlebih dahulu.");
      return;
    }

    setLoading(true);

    const order = {
      id: `YR-${Date.now().toString().slice(-8)}`,
      items,
      orderMethod,
      payment,
      address: orderMethod === "delivery" ? address.trim() : "",
      subtotal,
      discount,
      serviceFee,
      deliveryFee,
      total,
      status: "Pesanan berhasil dibuat",
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem("yumrush-last-order", JSON.stringify(order));
      localStorage.removeItem("yumrush-cart");
      router.push("/checkout/success");
    } catch {
      alert("Pesanan belum berhasil disimpan. Silakan coba lagi.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf5] px-4 py-8 text-[#30251f]">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => router.back()}
          className="mb-6 text-sm font-semibold text-[#a65d35] hover:underline"
        >
          ← Kembali
        </button>

        <h1 className="mb-2 text-3xl font-bold">Checkout</h1>
        <p className="mb-8 text-sm text-gray-500">
          Periksa pesanan kamu sebelum melakukan konfirmasi.
        </p>

        {items.length === 0 ? (
          <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <div className="mb-3 text-5xl">🛒</div>
            <h2 className="text-lg font-bold">Keranjang masih kosong</h2>
            <p className="mb-5 mt-2 text-sm text-gray-500">
              Yuk, pilih menu favorit kamu terlebih dahulu.
            </p>
            <button
              onClick={() => router.push("/explore")}
              className="rounded-xl bg-[#a65d35] px-6 py-3 font-semibold text-white"
            >
              Cari Menu
            </button>
          </section>
        ) : (
          <div className="grid gap-6 md:grid-cols-[1.4fr_0.9fr]">
            <div className="space-y-6">
              {/* Ringkasan pesanan */}
              <section className="rounded-2xl bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-lg font-bold">
                  Ringkasan Pesanan
                </h2>

                <div className="space-y-4">
                  {items.map((item, index) => (
                    <div
                      key={`${item.id}-${index}`}
                      className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-16 w-16 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#fff1e7] text-2xl">
                            🍽️
                          </div>
                        )}

                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-gray-500">
                            {item.quantity} item
                          </p>
                          {item.store && (
                            <p className="text-xs text-gray-400">
                              {item.store}
                            </p>
                          )}
                        </div>
                      </div>

                      <p className="whitespace-nowrap text-sm font-semibold">
                        {formatRupiah(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Metode pesanan */}
              <section className="rounded-2xl bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-lg font-bold">
                  Metode Pesanan
                </h2>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setOrderMethod("pickup")}
                    className={`rounded-xl border p-4 text-left transition ${
                      orderMethod === "pickup"
                        ? "border-[#a65d35] bg-[#fff3e9]"
                        : "border-gray-200 hover:border-[#d6a184]"
                    }`}
                  >
                    <span className="mb-2 block text-2xl">🏪</span>
                    <span className="block font-semibold">Pick Up</span>
                    <span className="text-xs text-gray-500">
                      Ambil langsung
                    </span>
                    {orderMethod === "pickup" && (
                      <span className="mt-2 block text-xs font-bold text-[#a65d35]">
                        ✓ Dipilih
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderMethod("delivery")}
                    className={`rounded-xl border p-4 text-left transition ${
                      orderMethod === "delivery"
                        ? "border-[#a65d35] bg-[#fff3e9]"
                        : "border-gray-200 hover:border-[#d6a184]"
                    }`}
                  >
                    <span className="mb-2 block text-2xl">🛵</span>
                    <span className="block font-semibold">Delivery</span>
                    <span className="text-xs text-gray-500">
                      Pesanan diantar
                    </span>
                    {orderMethod === "delivery" && (
                      <span className="mt-2 block text-xs font-bold text-[#a65d35]">
                        ✓ Dipilih
                      </span>
                    )}
                  </button>
                </div>

                {orderMethod === "delivery" && (
                  <div className="mt-5">
                    <label className="mb-2 block text-sm font-semibold">
                      Alamat Pengantaran
                    </label>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Masukkan alamat lengkap pengantaran..."
                      rows={3}
                      className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#a65d35]"
                    />
                    <p className="mt-2 text-xs text-gray-400">
                      Biaya pengantaran simulasi: Rp5.000
                    </p>
                  </div>
                )}
              </section>

              {/* Metode pembayaran */}
              <section className="rounded-2xl bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-lg font-bold">
                  Metode Pembayaran
                </h2>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setPayment("cod")}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left ${
                      payment === "cod"
                        ? "border-[#a65d35] bg-[#fff3e9]"
                        : "border-gray-200"
                    }`}
                  >
                    <div>
                      <p className="font-semibold">Bayar di Tempat</p>
                      <p className="text-xs text-gray-500">
                        Bayar saat pesanan diterima atau diambil
                      </p>
                    </div>
                    <span>{payment === "cod" ? "🔘" : "⚪"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPayment("qris")}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left ${
                      payment === "qris"
                        ? "border-[#a65d35] bg-[#fff3e9]"
                        : "border-gray-200"
                    }`}
                  >
                    <div>
                      <p className="font-semibold">E-Wallet / QRIS</p>
                      <p className="text-xs text-gray-500">
                        Pembayaran melalui QRIS
                      </p>
                    </div>
                    <span>{payment === "qris" ? "🔘" : "⚪"}</span>
                  </button>
                </div>

                {/* Tampilan QRIS */}
                {payment === "qris" && (
                  <div className="mt-5 rounded-2xl border border-[#f0dfd3] bg-[#fffaf5] p-5 text-center">
                    <div className="mb-3">
                      <h3 className="text-lg font-bold">
                        Pembayaran QRIS
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Scan kode QR berikut untuk simulasi pembayaran.
                      </p>
                    </div>

                    <div className="mx-auto w-fit rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                      <div
                        className="grid aspect-square w-56 gap-[2px]"
                        style={{
                          gridTemplateColumns: "repeat(29, minmax(0, 1fr))",
                          gridTemplateRows: "repeat(29, minmax(0, 1fr))",
                        }}
                      >
                        {qrPattern.flatMap((row, rowIndex) =>
                          row.map((dark, colIndex) => (
                            <div
                              key={`${rowIndex}-${colIndex}`}
                              className={dark ? "bg-black" : "bg-white"}
                            />
                          ))
                        )}
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-bold tracking-widest text-[#a65d35]">
                        YUMRUSH
                      </p>
                      <p className="mt-2 text-sm text-gray-500">
                        Total pembayaran
                      </p>
                      <p className="text-2xl font-bold text-[#a65d35]">
                        {formatRupiah(total)}
                      </p>
                    </div>

                    <div className="mt-4 rounded-xl bg-[#fff0e5] p-3 text-left">
                      <p className="text-xs font-semibold text-[#9a5938]">
                        Informasi pembayaran
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#9a5938]">
                        QR ini hanya ilustrasi untuk prototype Yumrush.
                        Kode tidak dapat dipindai dan belum terhubung
                        dengan transaksi pembayaran sungguhan.
                      </p>
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Rincian pembayaran */}
            <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm md:sticky md:top-6">
              <h2 className="mb-5 text-lg font-bold">
                Rincian Pembayaran
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Subtotal</span>
                  <span>{formatRupiah(subtotal)}</span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Diskon 50%</span>
                  <span className="text-green-600">
                    -{formatRupiah(discount)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Biaya layanan</span>
                  <span>{formatRupiah(serviceFee)}</span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Ongkos kirim</span>
                  <span>{formatRupiah(deliveryFee)}</span>
                </div>
              </div>

              <div className="my-5 border-t border-dashed border-gray-200" />

              <div className="flex items-center justify-between gap-3">
                <span className="font-bold">Total Pembayaran</span>
                <span className="text-xl font-bold text-[#a65d35]">
                  {formatRupiah(total)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleOrder}
                disabled={loading || items.length === 0}
                className="mt-6 w-full rounded-xl bg-[#a65d35] px-5 py-3.5 font-bold text-white transition hover:bg-[#8c4b2b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Memproses..." : "Konfirmasi Pesanan"}
              </button>

              <p className="mt-3 text-center text-xs text-gray-400">
                Pastikan detail pesanan kamu sudah benar.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
