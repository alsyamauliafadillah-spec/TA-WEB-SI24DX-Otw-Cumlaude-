
"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type CartItem = {
  id: string;
  name: string;
  store?: string;
  price: number;
  quantity: number;
  contents?: string;
  image?: string;
};

type OrderMethod = "pickup" | "delivery";
type PaymentMethod = "cod" | "qris";

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

// QR ilustrasi prototype, bukan kode pembayaran asli.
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

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedProduct = searchParams.get("product");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [orderMethod, setOrderMethod] = useState<OrderMethod>("pickup");
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("yumrush-cart");

      if (savedCart) {
        const parsed: unknown = JSON.parse(savedCart);

        if (Array.isArray(parsed)) {
          const validItems = parsed.filter(
            (item): item is CartItem =>
              item &&
              typeof item.id === "string" &&
              typeof item.name === "string" &&
              typeof item.price === "number" &&
              typeof item.quantity === "number"
          );

          setCart(validItems);
        }
      }
    } catch {
      setCart([]);
    }

    setLoaded(true);
  }, []);

  const items = selectedProduct
    ? cart.filter((item) => item.id === selectedProduct)
    : cart;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discount = Math.round(subtotal * 0.5);
  const serviceFee = 1000;
  const deliveryFee = orderMethod === "delivery" ? 5000 : 0;
  const total = subtotal - discount + serviceFee + deliveryFee;

  const handleOrder = () => {
    if (loading) return;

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
      const remainingCart = cart.filter(
        (item) => !items.some((orderedItem) => orderedItem.id === item.id)
      );

      localStorage.setItem("yumrush-last-order", JSON.stringify(order));
      localStorage.setItem("yumrush-cart", JSON.stringify(remainingCart));

      router.push("/checkout/success");
    } catch {
      alert("Pesanan belum berhasil disimpan. Silakan coba lagi.");
      setLoading(false);
    }
  };

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#fffaf5] p-6 text-[#30251f]">
        Memuat checkout...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf5] px-4 py-8 text-[#30251f]">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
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

            <h2 className="text-lg font-bold">
              {selectedProduct
                ? "Paket tidak ditemukan"
                : "Keranjang masih kosong"}
            </h2>

            <p className="mb-5 mt-2 text-sm text-gray-500">
              Yuk, pilih menu favorit kamu terlebih dahulu.
            </p>

            <button
              type="button"
              onClick={() => router.push("/explore")}
              className="rounded-xl bg-[#a65d35] px-6 py-3 font-semibold text-white transition hover:bg-[#8c4b2b]"
            >
              Cari Menu
            </button>
          </section>
        ) : (
          <div className="grid gap-6 md:grid-cols-[1.4fr_0.9fr]">
            <div className="space-y-6">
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
                      <div className="flex min-w-0 items-center gap-3">
                        {item.image?.startsWith("http") ||
                        item.image?.startsWith("/") ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-16 w-16 shrink-0 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#fff1e7] text-2xl">
                            {item.image || "🍽️"}
                          </div>
                        )}

                        <div className="min-w-0">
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
                    <label
                      htmlFor="delivery-address"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Alamat Pengantaran
                    </label>

                    <textarea
                      id="delivery-address"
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

              <section className="rounded-2xl bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-lg font-bold">
                  Metode Pembayaran
                </h2>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setPayment("cod")}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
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
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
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

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fffaf5] p-6 text-[#30251f]">
          Memuat checkout...
        </main>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
