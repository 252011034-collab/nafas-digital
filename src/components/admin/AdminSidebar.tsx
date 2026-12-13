"use client";

import { useEffect } from "react";
import type { AdminTab, AdminUser } from "@/types/admin";

const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: string }> = [
  { id: "overview", label: "Ringkasan Dashboard", icon: "dashboard" },
  { id: "donations", label: "Verifikasi Donasi", icon: "volunteer_activism" },
  { id: "trees", label: "Pohon & QR Code", icon: "qr_code_2" },
  { id: "monitoring", label: "Laporan Monitoring", icon: "monitoring" },
  { id: "regions", label: "Wilayah & Akses", icon: "settings" },
];

function Brand() {
  return (
    <div className="inline-flex items-center gap-3 min-w-0">
      <span className="w-10 h-10 rounded-md bg-surface-container-lowest/10 text-on-primary flex items-center justify-center shrink-0">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 4H9V9H4V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M15 4H20V9H15V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M4 15H9V20H4V15Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M13 20C13 15.5 16.5 12.5 21 12.5C21 17 18 20 13 20Z" fill="#22C55E" />
        </svg>
      </span>
      <span className="flex flex-col min-w-0">
        <span className="font-headline text-title-md text-on-primary leading-tight truncate">
          Nafas Digital
        </span>
        <span className="font-mono text-mono-sm text-primary-container leading-tight truncate">
          Panel Admin
        </span>
      </span>
    </div>
  );
}

function NavList({
  active,
  onSelect,
}: {
  active: AdminTab;
  onSelect: (tab: AdminTab) => void;
}) {
  return (
    <nav aria-label="Menu admin" className="flex flex-col gap-1.5">
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={isActive ? "page" : undefined}
            className={`flex items-center gap-3 rounded-md px-3.5 py-2.5 text-left transition-colors ${
              isActive
                ? "bg-accent text-on-accent font-headline text-label-lg"
                : "font-label text-label-lg text-primary-container hover:bg-surface-container-lowest/10 hover:text-on-primary"
            }`}
          >
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function UserCard({ user }: { user: AdminUser }) {
  return (
    <div className="flex items-center gap-3 rounded-md bg-surface-container-lowest/10 px-3 py-2.5 min-w-0">
      <span className="w-9 h-9 rounded-full bg-accent text-on-accent font-headline text-label-lg flex items-center justify-center shrink-0">
        {user.initials}
      </span>
      <span className="flex flex-col min-w-0">
        <span className="font-headline text-label-lg text-on-primary truncate">{user.name}</span>
        <span className="font-body text-label-sm text-primary-container truncate">{user.role}</span>
      </span>
    </div>
  );
}

export function AdminSidebar({
  active,
  onSelect,
  user,
  onLogout,
  mobileOpen,
  onCloseMobile,
}: {
  active: AdminTab;
  onSelect: (tab: AdminTab) => void;
  user: AdminUser;
  onLogout: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  return (
    <>
      <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:w-64 lg:shrink-0 lg:h-screen lg:sticky lg:top-0 bg-primary text-on-primary p-5">
        <div className="flex flex-col gap-8 min-h-0">
          <Brand />
          <NavList active={active} onSelect={onSelect} />
        </div>
        <div className="flex flex-col gap-3 pt-4 border-t border-on-primary/15">
          <UserCard user={user} />
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-3 rounded-md px-3.5 py-2.5 font-label text-label-lg text-primary-container hover:bg-surface-container-lowest/10 hover:text-on-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              logout
            </span>
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      <div
        className={`lg:hidden fixed inset-0 z-40 bg-primary/50 transition-opacity ${
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        role="presentation"
        onClick={onCloseMobile}
      />
      <div
        aria-hidden={!mobileOpen}
        className={`lg:hidden fixed inset-y-0 left-0 z-50 w-72 max-w-[85%] bg-primary text-on-primary p-5 flex flex-col justify-between transition-transform duration-state-change ease-state-change ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-8 min-h-0 overflow-y-auto">
          <div className="flex items-center justify-between gap-3">
            <Brand />
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Tutup menu"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest/10 text-on-primary shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <NavList
            active={active}
            onSelect={(tab) => {
              onSelect(tab);
              onCloseMobile();
            }}
          />
        </div>
        <div className="flex flex-col gap-3 pt-4 border-t border-on-primary/15">
          <UserCard user={user} />
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-3 rounded-md px-3.5 py-2.5 font-label text-label-lg text-primary-container hover:bg-surface-container-lowest/10 hover:text-on-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              logout
            </span>
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </>
  );
}
