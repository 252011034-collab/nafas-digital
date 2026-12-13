"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authService } from "@/lib/authService";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get("next") || "/admin";
  const next = rawNext.startsWith("/admin") ? rawNext : "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    authService
      .getSession()
      .then((session) => {
        if (session) router.replace(next);
      })
      .catch(() => undefined);
  }, [router, next]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await authService.login(email, password);
      router.replace(next);
      router.refresh();
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Gagal masuk.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md flex flex-col gap-5">
        <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-6 sm:p-7 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-11 h-11 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 4H9V9H4V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M15 4H20V9H15V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M4 15H9V20H4V15Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M13 20C13 15.5 16.5 12.5 21 12.5C21 17 18 20 13 20Z" fill="#22C55E" />
              </svg>
            </span>
            <div>
              <p className="font-headline text-title-lg text-on-surface">Nafas Digital</p>
              <p className="font-body text-label-sm text-on-surface-variant">
                Masuk Panel Admin
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface">Email Admin</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
                placeholder="admin@nafas.digital"
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
                placeholder="Masukkan password"
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
              />
            </label>

            {error ? (
              <p role="alert" className="font-body text-label-sm text-error flex items-start gap-1.5">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  error
                </span>
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent text-on-accent px-6 py-3 font-headline text-label-lg hover:opacity-90 active:scale-95 disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                login
              </span>
              {loading ? "Memeriksa…" : "Masuk"}
            </button>
          </form>

        </div>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant hover:text-primary"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              arrow_back
            </span>
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-surface" />}>
      <LoginForm />
    </Suspense>
  );
}
