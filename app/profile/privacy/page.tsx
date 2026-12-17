
import Link from "next/link";

const policies = [
  {
    title: "Informasi yang dikumpulkan",
    description:
      "Yumrush dapat menggunakan informasi akun, alamat pengiriman, nomor telepon, dan riwayat pesanan untuk mendukung penggunaan layanan.",
  },
  {
    title: "Penggunaan informasi",
    description:
      "Informasi digunakan untuk memproses pesanan, membantu pengiriman, memberikan pembaruan pesanan, dan meningkatkan kualitas layanan.",
  },
  {
    title: "Keamanan data",
    description:
      "Yumrush berupaya menjaga informasi pengguna agar tidak diakses atau digunakan tanpa izin.",
  },
  {
    title: "Berbagi informasi",
    description:
      "Informasi yang diperlukan dapat dibagikan kepada merchant atau mitra pengiriman untuk memenuhi pesanan.",
  },
  {
    title: "Hak pengguna",
    description:
      "Pengguna dapat memperbarui informasi profil dan mengelola preferensi notifikasi melalui aplikasi.",
  },
];

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
        </header>

        <section className="px-6 py-7">
          <p className="border-b border-[#eaeaea] pb-6 text-sm leading-7 text-gray-500">
            Kebijakan privasi ini menjelaskan bagaimana Yumrush
            menggunakan dan menjaga informasi pengguna selama
            menggunakan layanan.
          </p>

          <div>
            {policies.map((policy, index) => (
              <article
                key={policy.title}
                className="flex gap-4 border-b border-[#eaeaea] py-6"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f3f6f2] text-xs font-bold text-[#d68a43]">
                  {index + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-bold text-[#185438]">
                    {policy.title}
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {policy.description}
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
