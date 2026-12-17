
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function NotificationsPage() {
  const [orderNotification, setOrderNotification] = useState(true);
  const [promoNotification, setPromoNotification] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("yumrush-notifications");

    if (saved) {
      try {
        const settings = JSON.parse(saved);
        setOrderNotification(settings.order ?? true);
        setPromoNotification(settings.promo ?? true);
      } catch {}
    }
  }, []);

  function saveSettings(order: boolean, promo: boolean) {
    localStorage.setItem(
      "yumrush-notifications",
      JSON.stringify({ order, promo })
    );
  }

  function toggleOrder() {
    const next = !orderNotification;
    setOrderNotification(next);
    saveSettings(next, promoNotification);
  }

  function togglePromo() {
    const next = !promoNotification;
    setPromoNotification(next);
    saveSettings(orderNotification, next);
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto min-h-screen max-w-3xl">
        <header className="flex items-center gap-4 border-b border-[#eee] px-6 py-5">
          <Link href="/profile" className="text-2xl text-[#185438]">
            ←
          </Link>
          <h1 className="text-xl font-bold text-[#185438]">
            Notifikasi
          </h1>
        </header>

        <div className="space-y-4 px-5 py-6">
          <section className="flex items-center justify-between gap-4 rounded-3xl border border-[#eaeaea] p-5">
            <div>
              <h2 className="font-bold text-[#292929]">
                Pembaruan pesanan
              </h2>
              <p className="mt-2 text-xs text-gray-500">
                Pembayaran, persiapan, dan pengambilan pesanan
              </p>
            </div>

            <button
              onClick={toggleOrder}
              aria-label="Ubah notifikasi pesanan"
              aria-pressed={orderNotification}
              className={`relative h-8 w-14 shrink-0 rounded-full transition ${
                orderNotification ? "bg-[#185438]" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all ${
                  orderNotification ? "left-7" : "left-1"
                }`}
              />
            </button>
          </section>

          <section className="flex items-center justify-between gap-4 rounded-3xl border border-[#eaeaea] p-5">
            <div>
              <h2 className="font-bold text-[#292929]">
                Notifikasi promosi
              </h2>
              <p className="mt-2 text-xs text-gray-500">
                Penawaran Food Rescue dan harga khusus di sekitarmu
              </p>
            </div>

            <button
              onClick={togglePromo}
              aria-label="Ubah notifikasi promosi"
              aria-pressed={promoNotification}
              className={`relative h-8 w-14 shrink-0 rounded-full transition ${
                promoNotification ? "bg-[#185438]" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all ${
                  promoNotification ? "left-7" : "left-1"
                }`}
              />
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}
