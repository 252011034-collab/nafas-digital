"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  adminService,
  buildWaLink,
  formatDateLabel,
  formatRupiah,
} from "@/lib/adminService";
import type { DonationStatus, DonationView } from "@/types/admin";
import {
  Badge,
  EmptyState,
  Feedback,
  LoadingState,
  Modal,
  SectionHeading,
  statusTone,
} from "./ui";

type Filter = "Semua" | DonationStatus;

const FILTERS: Filter[] = ["Semua", "Menunggu Verifikasi", "Lunas", "Ditolak"];

function ktpUrl(treeId: string): string {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (typeof window !== "undefined" ? window.location.origin : "");
  return `${base}/pohon/${encodeURIComponent(treeId)}`;
}

function waMessage(donation: DonationView): string {
  const ids = donation.assigned_tree_id ? [donation.assigned_tree_id] : ["(dalam proses)"];
  const links = donation.assigned_tree_id ? ktpUrl(donation.assigned_tree_id) : "";
  return [
    `Halo ${donation.donor_name}, terima kasih atas donasi Anda untuk program Nafas Digital.`,
    "",
    `Donasi Anda telah kami verifikasi. ID Pohon: ${ids.join(", ")}.`,
    links ? `Lihat KTP Pohon:\n${links}` : "",
    "",
    "Salam hijau, Tim Nafas Digital.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function DonationsTab() {
  const [donations, setDonations] = useState<DonationView[] | null>(null);
  const [filter, setFilter] = useState<Filter>("Semua");
  const [proof, setProof] = useState<DonationView | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; tone: "success" | "error" }>({
    message: "",
    tone: "success",
  });

  const load = useCallback(async () => {
    try {
      setDonations(await adminService.getDonations());
    } catch (error) {
      setDonations([]);
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal memuat data donasi.",
        tone: "error",
      });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    if (!donations) return [];
    if (filter === "Semua") return donations;
    return donations.filter((donation) => donation.status === filter);
  }, [donations, filter]);

  async function handleApprove(donation: DonationView) {
    setBusyId(donation.id);
    try {
      const trees = await adminService.approveDonation(donation.id);
      await load();
      setFeedback({
        message: `Donasi ${donation.donor_name} disetujui. Slot pohon dibuat: ${trees
          .map((tree) => tree.id)
          .join(", ")}.`,
        tone: "success",
      });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal menyetujui donasi.",
        tone: "error",
      });
    } finally {
      setBusyId(null);
    }
  }

  async function handleReject(donation: DonationView) {
    const ok = window.confirm(`Tolak donasi dari ${donation.donor_name}?`);
    if (!ok) return;
    setBusyId(donation.id);
    try {
      await adminService.rejectDonation(donation.id);
      await load();
      setFeedback({
        message: `Donasi ${donation.donor_name} ditolak.`,
        tone: "success",
      });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal menolak donasi.",
        tone: "error",
      });
    } finally {
      setBusyId(null);
    }
  }

  if (!donations) return <LoadingState label="Memuat data donasi…" />;

  return (
    <div className="flex flex-col gap-5">
      <SectionHeading
        title="Verifikasi Donasi & Adopsi"
        subtitle="Tinjau bukti transfer, setujui donasi, lalu kirim informasi pohon ke donatur."
      />

      <Feedback message={feedback.message} tone={feedback.tone} />

      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((option) => {
          const count =
            option === "Semua"
              ? donations.length
              : donations.filter((donation) => donation.status === option).length;
          const active = filter === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-label text-label-sm border transition-colors ${
                active
                  ? "bg-primary text-on-primary border-primary"
                  : "bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container"
              }`}
            >
              {option}
              <span
                className={`rounded-full px-1.5 font-mono text-mono-sm ${
                  active ? "bg-surface-container-lowest/20" : "bg-surface-container"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon="volunteer_activism"
              title="Tidak ada donasi pada filter ini"
              description="Coba pilih filter lain."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/50 text-on-surface-variant">
                  <th className="py-3 px-4 font-label text-label-sm whitespace-nowrap">Donatur</th>
                  <th className="py-3 px-4 font-label text-label-sm whitespace-nowrap">WhatsApp</th>
                  <th className="py-3 px-4 font-label text-label-sm whitespace-nowrap">Wilayah</th>
                  <th className="py-3 px-4 font-label text-label-sm whitespace-nowrap">Jumlah</th>
                  <th className="py-3 px-4 font-label text-label-sm whitespace-nowrap">Nominal</th>
                  <th className="py-3 px-4 font-label text-label-sm whitespace-nowrap">Status</th>
                  <th className="py-3 px-4 font-label text-label-sm text-right whitespace-nowrap">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {filtered.map((donation) => {
                  const busy = busyId === donation.id;
                  return (
                    <tr key={donation.id} className="align-top hover:bg-surface-container-low/60">
                      <td className="py-3.5 px-4">
                        <p className="font-headline text-label-lg text-on-surface">
                          {donation.donor_name}
                        </p>
                        <p className="font-body text-label-sm text-on-surface-variant">
                          {formatDateLabel(donation.created_at)}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-mono-sm text-on-surface tabular-nums whitespace-nowrap">
                        {donation.whatsapp}
                      </td>
                      <td className="py-3.5 px-4 font-body text-body-md text-on-surface-variant">
                        {donation.regionName}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-mono-sm text-on-surface tabular-nums">
                        {donation.tree_count}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-mono-sm text-on-surface tabular-nums whitespace-nowrap">
                        {formatRupiah(donation.amount)}
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge tone={statusTone(donation.status)}>{donation.status}</Badge>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setProof(donation)}
                            className="inline-flex items-center gap-1 rounded-full bg-surface-container px-2.5 py-1 font-label text-label-sm text-primary hover:bg-surface-container-high"
                          >
                            <span
                              className="material-symbols-outlined text-label-lg"
                              aria-hidden="true"
                            >
                              receipt_long
                            </span>
                            Lihat Bukti
                          </button>

                          {donation.status === "Menunggu Verifikasi" ? (
                            <>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleApprove(donation)}
                                className="inline-flex items-center gap-1 rounded-full bg-accent text-on-accent px-2.5 py-1 font-label text-label-sm hover:opacity-90 disabled:opacity-60"
                              >
                                <span
                                  className="material-symbols-outlined text-label-lg"
                                  aria-hidden="true"
                                >
                                  check
                                </span>
                                Setujui
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleReject(donation)}
                                className="inline-flex items-center gap-1 rounded-full border border-error/50 text-error px-2.5 py-1 font-label text-label-sm hover:bg-error/10 disabled:opacity-60"
                              >
                                <span
                                  className="material-symbols-outlined text-label-lg"
                                  aria-hidden="true"
                                >
                                  close
                                </span>
                                Tolak
                              </button>
                            </>
                          ) : null}

                          {donation.status === "Lunas" ? (
                            <a
                              href={buildWaLink(donation.whatsapp, waMessage(donation))}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-primary text-on-primary px-2.5 py-1 font-label text-label-sm hover:opacity-95"
                            >
                              <span
                                className="material-symbols-outlined text-label-lg"
                                aria-hidden="true"
                              >
                                chat
                              </span>
                              Kirim Info via WA
                            </a>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={proof !== null}
        onClose={() => setProof(null)}
        title="Bukti Transfer"
        wide
        footer={
          <button
            type="button"
            onClick={() => setProof(null)}
            className="rounded-full bg-surface-container px-4 py-2 font-label text-label-sm text-on-surface hover:bg-surface-container-high"
          >
            Tutup
          </button>
        }
      >
        {proof ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-headline text-title-md text-on-surface">{proof.donor_name}</p>
                <p className="font-body text-label-sm text-on-surface-variant">
                  {proof.regionName || "Wilayah tidak diketahui"} • {proof.tree_count} pohon
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-mono-md text-on-surface tabular-nums">
                  {formatRupiah(proof.amount)}
                </p>
                <Badge tone={statusTone(proof.status)}>{proof.status}</Badge>
              </div>
            </div>
            {proof.proof_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={proof.proof_url}
                alt={`Bukti transfer dari ${proof.donor_name}`}
                className="w-full max-h-[60vh] object-contain rounded-md border border-outline-variant/50 bg-surface-container-low"
              />
            ) : (
              <p className="font-body text-body-md text-on-surface-variant">
                Bukti transfer belum diunggah.
              </p>
            )}
          </div>
        ) : null}
      </Modal>
    </div>
  );
}


