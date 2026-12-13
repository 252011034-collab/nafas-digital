"use client";

import { useEffect, useState } from "react";
import { adminService, formatRupiah, formatShortDate } from "@/lib/adminService";
import type { AdminTab, DashboardOverview } from "@/types/admin";
import {
  Badge,
  EmptyState,
  LoadingState,
  SectionHeading,
  StatCard,
  statusTone,
} from "./ui";

export function OverviewTab({
  onNavigate,
}: {
  onNavigate: (tab: AdminTab) => void;
}) {
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    adminService
      .getOverview()
      .then((overview) => {
        if (alive) setData(overview);
      })
      .catch((err) => {
        if (alive) setError(err instanceof Error ? err.message : "Gagal memuat ringkasan.");
      });
    return () => {
      alive = false;
    };
  }, []);

  if (error) {
    return (
      <EmptyState icon="error" title="Gagal memuat ringkasan" description={error} />
    );
  }
  if (!data) return <LoadingState label="Menghitung ringkasan…" />;

  const { stats, pendingDonations, flaggedTrees } = data;

  return (
    <div className="flex flex-col gap-6">
      <section aria-label="Statistik ringkasan" className="flex flex-col gap-3">
        <SectionHeading
          title="Ringkasan Dashboard"
          subtitle="Kondisi terkini program penanaman Nafas Digital."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            icon="forest"
            label="Total Pohon Tertanam"
            value={String(stats.totalTrees)}
            hint="Termasuk slot donasi baru"
          />
          <StatCard
            icon="savings"
            label="Donasi Terverifikasi"
            value={formatRupiah(stats.verifiedDonationAmount)}
            hint="Akumulasi donasi lunas"
          />
          <StatCard
            icon="pending_actions"
            label="Donasi Menunggu"
            value={String(stats.pendingDonations)}
            hint="Perlu diverifikasi admin"
          />
          <StatCard
            icon="eco"
            label="Pohon Sehat"
            value={`${stats.healthyPercent}%`}
            hint="Dari total pohon terdaftar"
          />
        </div>
      </section>

      <section aria-label="Peringatan cepat" className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-5 shadow-sm flex flex-col gap-4">
          <SectionHeading
            title="Donasi Menunggu Verifikasi"
            subtitle="Tinjau bukti transfer sebelum menyetujui."
            action={
              <button
                type="button"
                onClick={() => onNavigate("donations")}
                className="inline-flex items-center gap-1 rounded-full bg-surface-container px-3 py-1.5 font-label text-label-sm text-primary hover:bg-surface-container-high"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
                Buka
              </button>
            }
          />

          {pendingDonations.length === 0 ? (
            <EmptyState
              icon="task_alt"
              title="Tidak ada donasi menunggu"
              description="Semua donasi sudah ditinjau."
            />
          ) : (
            <ul className="flex flex-col gap-2.5">
              {pendingDonations.slice(0, 4).map((donation) => (
                <li
                  key={donation.id}
                  className="rounded-lg bg-surface-container-low border border-outline-variant/40 px-3.5 py-3 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-headline text-label-lg text-on-surface truncate">
                      {donation.donor_name}
                    </p>
                    <p className="font-body text-label-sm text-on-surface-variant">
                      {donation.regionName || "Wilayah belum ditentukan"} • {donation.tree_count} pohon •{" "}
                      {formatShortDate(donation.created_at)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                      {formatRupiah(donation.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate("donations")}
                      className="rounded-full bg-accent text-on-accent px-3 py-1 font-label text-label-sm hover:opacity-90"
                    >
                      Verifikasi
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-5 shadow-sm flex flex-col gap-4">
          <SectionHeading
            title="Pohon Perlu Tindakan"
            subtitle="Pohon berstatus butuh perawatan atau mati."
            action={
              <button
                type="button"
                onClick={() => onNavigate("monitoring")}
                className="inline-flex items-center gap-1 rounded-full bg-surface-container px-3 py-1.5 font-label text-label-sm text-primary hover:bg-surface-container-high"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
                Buka
              </button>
            }
          />

          {flaggedTrees.length === 0 ? (
            <EmptyState
              icon="park"
              title="Semua pohon sehat"
              description="Tidak ada pohon yang ditandai bermasalah."
            />
          ) : (
            <ul className="flex flex-col gap-2.5">
              {flaggedTrees.slice(0, 4).map((tree) => (
                <li
                  key={tree.id}
                  className="rounded-lg bg-surface-container-low border border-outline-variant/40 px-3.5 py-3 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-mono-sm text-on-surface tabular-nums">{tree.id}</p>
                    <p className="font-body text-label-sm text-on-surface-variant truncate">
                      {tree.species_name} • {tree.regionName}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge tone={statusTone(tree.status)}>{tree.status}</Badge>
                    <button
                      type="button"
                      onClick={() => onNavigate("monitoring")}
                      className="rounded-full bg-surface-container px-3 py-1 font-label text-label-sm text-primary hover:bg-surface-container-high"
                    >
                      Tindak Lanjut
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
