"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

type Account = {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: string;
};

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [savedAccount, setSavedAccount] = useState<Account | null>(null);

  useEffect(() => {
    try {
      const rememberedEmail = localStorage.getItem(
        "yumrush_remembered_account"
      );

      const accounts: Account[] = JSON.parse(
        localStorage.getItem("yumrush_accounts") || "[]"
      );

      if (rememberedEmail) {
        const account = accounts.find(
          (item) => item.email === rememberedEmail
        );

        if (account) {
          setSavedAccount(account);
          setEmail(account.email);
        }
      }

      const params = new URLSearchParams(window.location.search);

      if (params.get("registered") === "1") {
        setMessage("Akun berhasil dibuat. Silakan Sign In.");
      }
    } catch {
      setMessage("Terjadi kesalahan saat membaca data akun.");
    }
  }, []);

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    try {
      const accounts: Account[] = JSON.parse(
        localStorage.getItem("yumrush_accounts") || "[]"
      );

      const normalizedEmail = email.trim().toLowerCase();

      const account = accounts.find(
        (item) =>
          item.email.toLowerCase() === normalizedEmail &&
          item.password === password
      );

      if (!account) {
        setMessage("Email atau password tidak sesuai.");
        return;
      }

      if (remember) {
        localStorage.setItem(
          "yumrush_remembered_account",
          account.email
        );
      } else {
        localStorage.removeItem("yumrush_remembered_account");
      }

      localStorage.setItem(
        "yumrush_current_user",
        JSON.stringify({
          name: account.name,
          email: account.email,
          phone: account.phone,
          role: account.role,
        })
      );

      if (account.role === "admin") {
        router.push("/admin");
      } else if (account.role === "seller") {
        router.push("/seller");
      } else {
        router.push("/");
      }
    } catch {
      setMessage("Login gagal. Silakan coba kembali.");
    }
  }

  function handleContinue() {
    if (!savedAccount) return;

    setEmail(savedAccount.email);
    setMessage("Masukkan password untuk melanjutkan.");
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
              FOOD RESCUE IN BANDAR LAMPUNG
            </p>
            <h1 className="text-5xl font-extrabold leading-tight text-[#145c38] xl:text-6xl">
              Good food deserves a second chance.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-500">
              Temukan makanan berkualitas dari restoran, kafe, dan bakery
              dengan harga yang lebih hemat.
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
              GOOD TO SEE YOU AGAIN
            </p>
            <h2 className="mt-3 text-4xl font-extrabold">Welcome Back!</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Sign in untuk menemukan makanan enak dengan harga lebih hemat.
            </p>

            {savedAccount && (
              <button
                type="button"
                onClick={handleContinue}
                className="mt-6 w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-left transition hover:bg-white/20"
              >
                <span className="block text-xs text-white/60">
                  Continue with your saved account
                </span>
                <span className="mt-1 block text-sm font-bold">
                  {savedAccount.name}
                </span>
                <span className="block text-xs text-white/70">
                  {savedAccount.email}
                </span>
              </button>
            )}

            <form onSubmit={handleLogin} className="mt-9 space-y-5">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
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

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <label className="flex cursor-pointer items-center gap-2 text-white/80">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="accent-[#ff914d]"
                  />
                  Remember this account
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setMessage("Fitur lupa password akan dibuat nanti.")
                  }
                  className="font-semibold text-[#ffad78]"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-white py-4 text-sm font-extrabold text-[#145c38] transition hover:bg-[#ff914d] hover:text-white"
              >
                Sign In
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

            <p className="mt-8 text-center text-sm text-white/75">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-bold text-[#ffad78] hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
