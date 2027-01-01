"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Pendaftaran berhasil disimulasikan. Akun akan dihubungkan nanti.");
  }

  return (
    <main className="min-h-screen bg-[#f1f7f1] p-4 md:p-8">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl">
        <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-[#f8faf6] p-10 lg:flex xl:p-14">
          <Link href="/" className="block">
            <Image
              src="/yumrush-wordmark-official.png"
              alt="Yumrush"
              width={190}
              height={65}
              className="h-auto w-[190px] object-contain"
              priority
            />
          </Link>

          <div className="relative z-10 max-w-md">
            <p className="mb-4 text-sm font-bold tracking-widest text-[#ff914d]">
              JOIN OUR FOOD RESCUE COMMUNITY
            </p>
            <h1 className="text-5xl font-extrabold leading-tight text-[#145c38] xl:text-6xl">
              Be part of something good.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-500">
              Bergabung dengan YumRush dan nikmati makanan berkualitas dengan harga lebih hemat
              sambil mengurangi food waste.
            </p>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute h-64 w-64 rounded-full bg-[#e4f2e5]" />
            <Image
              src="/yumrush-food-bag.png"
              alt="Tas belanja berisi makanan"
              width={520}
              height={420}
              className="relative z-10 h-auto w-full max-w-[420px] object-contain"
            />
          </div>

          <p className="text-xs text-gray-400">
            Save food, save money, make an impact.
          </p>
        </section>

        <section className="flex w-full items-center justify-center bg-[#145c38] px-6 py-12 text-white sm:px-10 lg:w-1/2 lg:px-12 xl:px-16">
          <div className="w-full max-w-md">
            <Link href="/" className="mb-12 block lg:hidden">
              <Image
                src="/yumrush-wordmark-official.png"
                alt="Yumrush"
                width={160}
                height={55}
                className="h-auto w-[160px] object-contain"
              />
            </Link>

            <p className="text-xs font-bold tracking-widest text-[#ffad78]">
              START YOUR FOOD RESCUE JOURNEY
            </p>
            <h2 className="mt-3 text-4xl font-extrabold">Create Account</h2>
            <p className="mt-3 text-sm text-white/70">
              Buat akun dan mulai temukan makanan favoritmu.
            </p>

            <form onSubmit={handleRegister} className="mt-8 space-y-4">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Masukkan nama lengkap"
                  className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#ff914d]"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="name@email.com"
                  className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#ff914d]"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#ff914d]"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-semibold">
                  Password
                </label>
                <div className="flex items-center rounded-xl bg-white pr-4 focus-within:ring-2 focus-within:ring-[#ff914d]">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    placeholder="Minimal 8 karakter"
                    className="w-full rounded-xl bg-transparent px-4 py-3.5 text-sm text-gray-800 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-xs font-semibold text-gray-500"
                  >
                    {showPassword ? "Sembunyi" : "Lihat"}
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-2 text-xs leading-relaxed text-white/80">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 shrink-0 accent-[#ff914d]"
                />
                <span>
                  Saya menyetujui Syarat dan Ketentuan serta Kebijakan Privasi YumRush.
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-white py-4 text-sm font-extrabold text-[#145c38] transition hover:bg-[#ff914d] hover:text-white"
              >
                Create Account
              </button>

              {message && (
                <p role="status" className="rounded-xl bg-white/10 p-3 text-sm text-white">
                  {message}
                </p>
              )}
            </form>

            <p className="mt-7 text-center text-sm text-white/75">
              Already have an account?{" "}
              <Link className="font-bold text-[#ffad78] hover:underline" href="/login">
                Sign In
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}