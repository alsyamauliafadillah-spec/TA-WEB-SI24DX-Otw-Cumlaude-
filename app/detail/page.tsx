
"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

const products = {
  croissant: {
    id: "croissant-rescue-box",
    name: "Croissant Rescue Box",
    store: "Roti Pagi",
    price: 32200,
    oldPrice: 64400,
    rating: "5,0",
    reviews: 1,
    stock: 4,
    contents: "4 × Butter croissant",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1000",
  },
  sushi: {
    id: "sushi-rescue-box",
    name: "Sushi Rescue Box",
    store: "Kopi Halaman",
    price: 0,
    oldPrice: 0,
    rating: "5,0",
    reviews: 1,
    stock: 0,
    contents: "Informasi isi paket belum tersedia.",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1000",
  },
};

type CartItem = {
  id: string;
  name: string;
  store: string;
  price: number;
  quantity: number;
  contents: string;
  image: string;
};

function DetailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const selected = searchParams.get("product");
  const product = selected === "sushi" ? products.sushi : products.croissant;

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const addToCart = () => {
    if (product.price <= 0 || product.stock <= 0) {
      setMessage("Informasi produk belum tersedia untuk pemesanan.");
      return;
    }

    try {
      const savedCart = localStorage.getItem("yumrush-cart");
      const cart: CartItem[] = savedCart ? JSON.parse(savedCart) : [];

      if (!Array.isArray(cart)) {
        setMessage("Keranjang tidak dapat dibaca. Silakan coba lagi.");
        return;
      }

      const existingItem = cart.find((item) => item.id === product.id);
      const currentQuantity = existingItem ? existingItem.quantity : 0;

      if (currentQuantity + quantity > product.stock) {
        setMessage("Jumlah melebihi stok yang tersedia.");
        return;
      }

      let updatedCart: CartItem[];

      if (existingItem) {
        updatedCart = cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updatedCart = [
          ...cart,
          {
            id: product.id,
            name: product.name,
            store: product.store,
            price: product.price,
            quantity,
            contents: product.contents,
            image: product.image,
          },
        ];
      }

      localStorage.setItem("yumrush-cart", JSON.stringify(updatedCart));
      router.push("/cart");
    } catch {
      setMessage("Terjadi kesalahan saat menambahkan produk ke keranjang.");
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#252b25]">
      <header className="sticky top-0 z-20 flex items-center gap-5 border-b border-gray-100 bg-white px-5 py-4">
        <Link
          href="/explore"
          aria-label="Kembali ke Jelajahi"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#e5eae5] text-3xl text-[#194d32] transition hover:bg-[#f3f6f1]"
        >
          ←
        </Link>

        <h1 className="text-2xl font-bold text-[#194d32]">
          Detail Menu
        </h1>
      </header>

      <div className="mx-auto max-w-2xl pb-10">
        <img
          src={product.image}
          alt={product.name}
          className="h-[280px] w-full object-cover sm:h-[420px]"
        />

        <section className="relative -mt-7 rounded-t-[36px] bg-white px-5 pb-8 pt-7 sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            {product.name}
          </h2>

          <p className="mt-5 text-xl font-bold text-[#194d32] underline">
            {product.store}
          </p>

          <p className="mt-7 text-lg sm:text-xl">
            <span className="font-bold text-[#a94116]">★</span>{" "}
            <strong className="text-[#194d32]">
              {product.rating} dari 5
            </strong>{" "}
            <span className="text-gray-500">
              ({product.reviews} ulasan)
            </span>
          </p>

          {product.price > 0 ? (
            <div className="mt-7">
              <p className="text-3xl font-extrabold text-[#194d32]">
                Rp{product.price.toLocaleString("id-ID")}
                <span className="text-xl text-gray-600"> /paket</span>
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-xl text-gray-500 line-through">
                  Rp{product.oldPrice.toLocaleString("id-ID")}
                </span>

                <span className="rounded-lg bg-red-50 px-3 py-1 font-bold text-red-700">
                  50% OFF
                </span>
              </div>

              <p className="mt-3 text-lg text-gray-600">
                ◷ Promo Food Rescue
              </p>

              <p className="mt-3 font-bold text-gray-600">
                Sisa {product.stock} paket
              </p>

              <p className="mt-3 text-gray-600">
                Batas pemesanan online: <strong>20.45 WIB</strong>
              </p>
            </div>
          ) : (
            <p className="mt-7 rounded-xl bg-[#f3f6f1] p-4 text-sm text-gray-600">
              Informasi harga, stok, dan paket produk ini belum tersedia.
            </p>
          )}

          <div className="mt-10 rounded-[28px] bg-[#f3f6f1] p-5 sm:p-6">
            <h3 className="text-xl font-bold text-[#194d32] sm:text-2xl">
              Isi 1 Paket
            </h3>

            <ul className="mt-6 list-inside list-disc text-lg">
              <li>{product.contents}</li>
            </ul>
          </div>

          <div className="mt-7 rounded-[28px] bg-[#eaf4ec] p-5 sm:p-6">
            <h3 className="text-xl font-bold text-[#194d32] sm:text-2xl">
              Informasi Pengambilan & Konsumsi
            </h3>

            <div className="mt-8 border-b border-[#cbdccd] pb-5">
              <p className="text-lg font-bold">Batas Pengambilan</p>
              <p className="mt-2 text-base sm:text-lg">
                Maksimal pukul 20.45 WIB.
              </p>
            </div>

            <div className="pt-5">
              <p className="text-lg font-bold">Batas Konsumsi</p>
              <p className="mt-2 text-base sm:text-lg">
                Perhatikan informasi kesegaran dan konsumsi produk dari merchant.
              </p>
            </div>
          </div>

          {product.price > 0 && (
            <div className="mt-8 rounded-2xl border border-gray-200 p-5">
              <p className="font-bold text-[#194d32]">
                Jumlah Paket
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <span className="text-gray-600">
                  Pilih jumlah paket
                </span>

                <div className="flex items-center gap-5 rounded-full border px-4 py-2">
                  <button
                    type="button"
                    aria-label="Kurangi jumlah"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="text-xl font-bold text-[#194d32] disabled:opacity-30"
                  >
                    −
                  </button>

                  <span className="font-bold">{quantity}</span>

                  <button
                    type="button"
                    aria-label="Tambah jumlah"
                    onClick={() =>
                      setQuantity(Math.min(product.stock, quantity + 1))
                    }
                    disabled={quantity >= product.stock}
                    className="text-xl font-bold text-[#194d32] disabled:opacity-30"
                  >
                    +
                  </button>
                </div>
              </div>

              <p className="mt-4 text-lg font-extrabold text-[#194d32]">
                Total: Rp{(product.price * quantity).toLocaleString("id-ID")}
              </p>

              <button
                type="button"
                onClick={addToCart}
                className="mt-6 w-full rounded-2xl bg-[#194d32] px-5 py-4 text-lg font-bold text-white transition hover:bg-[#22633f]"
              >
                Tambah ke Keranjang
              </button>

              {message && (
                <p className="mt-3 text-sm font-semibold text-red-600">
                  {message}
                </p>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default function DetailPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-white text-[#194d32]">
          Memuat detail menu...
        </main>
      }
    >
      <DetailContent />
    </Suspense>
  );
}
