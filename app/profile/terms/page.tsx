
import Link from "next/link";

const terms = [
  {
    title: "Penggunaan layanan",
    description:
      "Gunakan Yumrush secara wajar untuk menemukan dan memesan makanan berlebih yang masih layak konsumsi dari usaha kuliner di Bandar Lampung.",
  },
  {
    title: "Pesanan dan pembayaran",
    description:
      "Harga, stok, jadwal Pick Up, dan ongkir Delivery (jika dipilih) ditampilkan sebelum konfirmasi.",
  },
  {
    title: "Keamanan pangan",
    description:
      "Merchant bertanggung jawab atas penanganan dan informasi makanan. Pengguna tetap perlu memperhatikan alergi dan kondisi produk saat diterima.",
  },
  {
    title: "Pembatalan dan refund",
    description:
      "Ketersediaan pembatalan dan refund bergantung pada status serta metode pembayaran pesanan.",
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto min-h-screen max-w-3xl">
        <header className="flex items-center gap-4 border-b border-[#eee] px-6 py-5">
          <Link
            href="/profile"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-2xl text-[#185438]"
          >
            ←
          </Link>

          <h1 className="text-xl font-bold text-[#185438]">
            Terms & Conditions
          </h1>
        </header>

        <section className="px-6 py-7">
          <p className="border-b border-[#eaeaea] pb-7 text-sm leading-7 text-gray-500">
            Informasi berikut dibuat ringkas agar mudah dipahami pengguna
            Yumrush.
          </p>

          <div>
            {terms.map((item, index) => (
              <article
                key={item.title}
                className="flex gap-4 border-b border-[#eaeaea] py-6"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f3f6f2] text-xs font-bold text-[#d68a43]">
                  {index + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-bold text-[#185438]">
                    {item.title}
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
