"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/authService";
import type { AdminTab, AdminUser } from "@/types/admin";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { OverviewTab } from "@/components/admin/OverviewTab";
import { DonationsTab } from "@/components/admin/DonationsTab";
import { TreesAndQRTab } from "@/components/admin/TreesAndQRTab";
import { MonitoringTab } from "@/components/admin/MonitoringTab";
import { RegionsSettingsTab } from "@/components/admin/RegionsSettingsTab";

const TAB_META: Record<AdminTab, { title: string; subtitle: string }> = {
  overview: {
    title: "Ringkasan Dashboard",
    subtitle: "Pantau kondisi program penanaman dan tindakan yang perlu diambil.",
  },
  donations: {
    title: "Verifikasi Donasi",
    subtitle: "Tinjau bukti transfer dan setujui adopsi pohon.",
  },
  trees: {
    title: "Pohon & QR Code",
    subtitle: "Registrasi bibit baru dan cetak plang KTP Pohon.",
  },
  monitoring: {
    title: "Laporan Monitoring",
    subtitle: "Kelola laporan pertumbuhan dari petani lapangan.",
  },
  regions: {
    title: "Wilayah & Akses",
    subtitle: "Atur wilayah tanam, kelompok tani, dan PIN petugas.",
  },
};

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    authService
      .getSession()
      .then((session) => {
        if (!alive) return;
        if (!session) {
          router.replace("/login");
          return;
        }
        setUser(session);
        setChecking(false);
      })
      .catch(() => {
        if (alive) router.replace("/login");
      });
    return () => {
      alive = false;
    };
  }, [router]);

  async function handleLogout() {
    try {
      await authService.logout();
    } finally {
      router.replace("/login");
    }
  }

  if (checking || !user) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="flex items-center gap-3">
          <span
            className="inline-block w-5 h-5 rounded-full border-2 border-outline-variant border-t-primary animate-spin"
            aria-hidden="true"
          />
          <span className="font-body text-body-md text-on-surface-variant">
            Memeriksa sesi admin…
          </span>
        </div>
      </div>
    );
  }

  const meta = TAB_META[tab];

  return (
    <div className="min-h-screen bg-surface lg:flex">
      <AdminSidebar
        active={tab}
        onSelect={setTab}
        user={user}
        onLogout={handleLogout}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="lg:hidden bg-primary text-on-primary px-4 py-3 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-sm bg-surface-container-lowest/10 flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 4H9V9H4V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M15 4H20V9H15V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M4 15H9V20H4V15Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M13 20C13 15.5 16.5 12.5 21 12.5C21 17 18 20 13 20Z" fill="#22C55E" />
              </svg>
            </span>
            <span className="font-headline text-title-md text-on-primary truncate">
              Nafas Digital — Admin
            </span>
          </div>
          <button
            type="button"
            aria-label="Buka menu admin"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest/10 text-on-primary shrink-0"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              menu
            </span>
          </button>
        </div>

        <header className="bg-surface-container-lowest border-b border-outline-variant/40 px-4 sm:px-6 py-4">
          <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-on-surface text-balance">
                {meta.title}
              </h1>
              <p className="font-body text-body-md text-on-surface-variant mt-0.5 text-pretty">
                {meta.subtitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-surface-container px-3.5 py-2 border border-outline-variant/40 shrink-0">
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary font-headline text-label-sm flex items-center justify-center">
                {user.initials}
              </span>
              <span className="font-label text-label-sm text-on-surface whitespace-nowrap">
                {user.name}
              </span>
            </span>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 py-6 w-full max-w-[1200px] mx-auto">
          {tab === "overview" ? <OverviewTab onNavigate={setTab} /> : null}
          {tab === "donations" ? <DonationsTab /> : null}
          {tab === "trees" ? <TreesAndQRTab /> : null}
          {tab === "monitoring" ? <MonitoringTab /> : null}
          {tab === "regions" ? (
            <RegionsSettingsTab user={user} onLogout={handleLogout} />
          ) : null}
        </main>
      </div>
    </div>
  );
}
