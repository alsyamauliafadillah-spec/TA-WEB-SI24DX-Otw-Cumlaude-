"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const termsSections = [
  {
    number: "01",
    title: "Introduction",
    content:
      "Yumrush is a food surplus marketplace serving Bandar Lampung, Indonesia. We connect users with participating restaurants, cafés, bakeries, and other food businesses offering surplus food at reduced prices. By using Yumrush, you agree to these terms.",
  },
  {
    number: "02",
    title: "Account Registration",
    content:
      "You must provide accurate and current information when creating an account. You are responsible for keeping your password secure and for activity under your account. Please contact Yumrush promptly if you believe your account has been accessed without permission.",
  },
  {
    number: "03",
    title: "Ordering & Payment",
    content:
      "Product availability, contents, pickup times, and prices are set by participating businesses and may change until an order is confirmed. You agree to pay the total shown at checkout using an available payment method. Any applicable taxes or service fees will be shown before confirmation.",
  },
  {
    number: "04",
    title: "Food Safety & Quality",
    content:
      "Partner businesses are responsible for preparing, storing, describing, and packaging food in line with applicable Indonesian food-safety requirements. Because surplus offers may vary, images and expected contents are illustrative. Tell the business about allergies before ordering and do not consume food that appears unsafe.",
  },
  {
    number: "05",
    title: "Pick Up & Delivery",
    content:
      "Arrive at the stated Pick Up location before the deadline and show your confirmation. Where Delivery is offered, confirm the recipient, destination and route-based fee at checkout.",
  },
  {
    number: "06",
    title: "Cancellation & Refund",
    content:
      "Cancellation options depend on the order status and are shown in the app. Refunds may be considered when an order is cancelled by the business, unavailable at pickup, materially different from its description, or unsafe. Approved refunds are returned through the original payment method and processing times may vary.",
  },
  {
    number: "07",
    title: "User Responsibilities",
    content:
      "Use Yumrush lawfully and respectfully. Do not misuse offers, submit false claims, resell purchases commercially without permission, interfere with the service, or treat partner staff or couriers abusively. Repeated no-shows or harmful activity may lead to account restrictions.",
  },
  {
    number: "08",
    title: "Privacy Policy",
    content:
      "We use account, order, payment-reference, location, and support information to operate Yumrush, process transactions, prevent fraud, and improve the service. Information is shared only with relevant partners and service providers when needed to fulfil an order or meet legal obligations. See the Yumrush Privacy Policy for full details and user rights.",
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [showTerms, setShowTerms] = useState(false);

  useEffect(() => {
    if (!showTerms) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setShowTerms(false);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showTerms]);

  function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const phone = String(formData.get("phone") || "").trim();
    const password = String(formData.get("password") || "");

    try {
      const savedAccounts = JSON.parse(
        localStorage.getItem("yumrush_accounts") || "[]"
      );

      const existingAccount = savedAccounts.find(
        (account: { email: string }) => account.email === email
      );

      if (existingAccount) {
        setMessage("Email sudah terdaftar. Silakan Sign In.");
        return;
      }

      const newAccount = {
        name,
        email,
        phone,
        password,
        role: "customer",
      };

      localStorage.setItem(
        "yumrush_accounts",
        JSON.stringify([...savedAccounts, newAccount])
      );

      router.push("/login?registered=1");
    } catch {
      setMessage("Pendaftaran gagal. Silakan coba kembali.");
    }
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
              Bergabung dengan YumRush dan nikmati makanan berkualitas dengan
              harga lebih hemat sambil mengurangi food waste.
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
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Masukkan nama lengkap"
                  className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#ff914d]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@email.com"
                  className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#ff914d]"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold"
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#ff914d]"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold"
                >
                  Password
                </label>
                <div className="flex items-center rounded-xl bg-white pr-4 focus-within:ring-2 focus-within:ring-[#ff914d]">
                  <input
                    id="password"
                    name="password"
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
                  Saya menyetujui{" "}
                  <button
                    type="button"
                    onClick={() => setShowTerms(true)}
                    className="font-semibold text-[#ffad78] underline underline-offset-2 hover:text-white"
                  >
                    Syarat dan Ketentuan
                  </button>{" "}
                  YumRush.
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-white py-4 text-sm font-extrabold text-[#145c38] transition hover:bg-[#ff914d] hover:text-white"
              >
                Create Account
              </button>

              {message && (
                <p
                  role="status"
                  className="rounded-xl bg-white/10 p-3 text-sm text-white"
                >
                  {message}
                </p>
              )}
            </form>

            <p className="mt-7 text-center text-sm text-white/75">
              Already have an account?{" "}
              <Link
                className="font-bold text-[#ffad78] hover:underline"
                href="/login"
              >
                Sign In
              </Link>
            </p>
          </div>
        </section>
      </div>

      {showTerms && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowTerms(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
        >
          <div
            className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 border-b border-gray-200 px-6 py-5 sm:px-8">
              <button
                type="button"
                onClick={() => setShowTerms(false)}
                aria-label="Kembali"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 text-[#145c38] transition hover:bg-[#f1f7f1]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
              </button>

              <h2
                id="terms-modal-title"
                className="text-xl font-extrabold text-[#145c38] sm:text-2xl"
              >
                Terms & Conditions
              </h2>
            </div>

            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              <p className="mb-6 text-sm leading-relaxed text-gray-600">
                These terms apply to everyone who creates an account, places
                an order, or otherwise uses Yumrush and its food rescue
                marketplace services.
              </p>

              <div className="divide-y divide-gray-200 border-t border-gray-200">
                {termsSections.map((section) => (
                  <div
                    key={section.number}
                    className="flex items-start gap-4 py-5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fff3eb] text-xs font-bold text-[#ff914d]">
                      {section.number}
                    </span>

                    <div>
                      <h3 className="text-sm font-bold text-[#145c38] sm:text-base">
                        {section.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                        {section.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
                Last updated: November 2026
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
