"use client";

import { useCallback, useEffect, useState } from "react";
import { adminService, formatDateLabel } from "@/lib/adminService";
import type { Condition, TreeView, TreeUpdate } from "@/types/admin";
import {
  Badge,
  EmptyState,
  Feedback,
  LoadingState,
  SectionHeading,
  statusTone,
} from "./ui";

const CONDITIONS: Condition[] = ["Sehat", "Butuh Perawatan", "Mati / Perlu Ganti"];
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export function MonitoringTab() {
  const [trees, setTrees] = useState<TreeView[]>([]);
  const [entries, setEntries] = useState<TreeUpdate[] | null>(null);
  const [treeId, setTreeId] = useState("");
  const [height, setHeight] = useState("");
  const [condition, setCondition] = useState<Condition>("Sehat");
  const [notes, setNotes] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const [photoName, setPhotoName] = useState("Foto dari WhatsApp petani (opsional)");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; tone: "success" | "error" }>({
    message: "",
    tone: "success",
  });

  const load = useCallback(async () => {
    try {
      const [treeList, monitoring] = await Promise.all([
        adminService.getTrees(),
        adminService.getMonitoring(),
      ]);
      setTrees(treeList);
      setEntries(monitoring);
      setTreeId((current) => current || treeList[0]?.id || "");
    } catch (error) {
      setEntries([]);
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal memuat laporan monitoring.",
        tone: "error",
      });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function handlePhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFeedback({ message: "Berkas harus berupa gambar.", tone: "error" });
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setFeedback({ message: "Ukuran foto maksimal 5 MB.", tone: "error" });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoDataUrl(typeof reader.result === "string" ? reader.result : "");
      setPhotoName(file.name);
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    const heightValue = Number.parseFloat(height);
    if (!Number.isFinite(heightValue) || heightValue <= 0) {
      setFeedback({ message: "Tinggi pohon harus lebih dari 0 cm.", tone: "error" });
      return;
    }
    if (!treeId) {
      setFeedback({ message: "Pilih pohon terlebih dahulu.", tone: "error" });
      return;
    }

    setBusy(true);
    try {
      await adminService.addMonitoring({
        tree_id: treeId,
        height_cm: heightValue,
        condition,
        notes,
        photo_url: photoDataUrl,
      });
      await load();
      setHeight("");
      setNotes("");
      setPhotoDataUrl("");
      setPhotoName("Foto dari WhatsApp petani (opsional)");
      setFeedback({
        message: `Laporan monitoring untuk ${treeId} berhasil disimpan.`,
        tone: "success",
      });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal menyimpan laporan.",
        tone: "error",
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(entry: TreeUpdate) {
    const ok = window.confirm(
      `Hapus laporan ${entry.tree_id} tanggal ${formatDateLabel(entry.created_at)}?`,
    );
    if (!ok) return;
    try {
      await adminService.deleteMonitoring(entry.id);
      await load();
      setFeedback({ message: "Laporan monitoring dihapus.", tone: "success" });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal menghapus laporan.",
        tone: "error",
      });
    }
  }

  if (!entries) return <LoadingState label="Memuat laporan monitoring…" />;

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading
        title="Kelola Laporan Monitoring"
        subtitle="Unggah laporan lapangan dari petani dan moderasi riwayat pertumbuhan."
      />

      <Feedback message={feedback.message} tone={feedback.tone} />

      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="xl:col-span-5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-5 sm:p-6 shadow-sm flex flex-col gap-4"
        >
          <div>
            <h3 className="font-headline text-title-md text-on-surface">
              Unggah Laporan Manual
            </h3>
            <p className="font-body text-label-sm text-on-surface-variant mt-0.5">
              Mode admin / offline: input laporan yang dikirim petani via WhatsApp.
            </p>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface">Pilih Pohon</span>
            <select
              value={treeId}
              onChange={(event) => setTreeId(event.target.value)}
              required
              className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
            >
              {trees.length === 0 ? (
                <option value="">Belum ada pohon terdaftar</option>
              ) : (
                trees.map((tree) => (
                  <option key={tree.id} value={tree.id}>
                    {tree.id} — {tree.species_name}
                  </option>
                ))
              )}
            </select>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface">Tinggi (cm)</span>
              <input
                type="number"
                min={1}
                step={1}
                value={height}
                onChange={(event) => setHeight(event.target.value)}
                placeholder="Contoh: 85"
                required
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-mono text-mono-sm text-on-surface tabular-nums focus:border-primary focus:ring-accent/30"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface">Kondisi</span>
              <select
                value={condition}
                onChange={(event) => setCondition(event.target.value as Condition)}
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
              >
                {CONDITIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface">Foto Laporan</span>
            <label className="cursor-pointer rounded-md border border-dashed border-primary/50 bg-surface-container-low p-4 flex flex-col items-center justify-center gap-2 text-center hover:bg-surface-container transition-colors">
              {photoDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photoDataUrl}
                  alt="Pratinjau foto laporan"
                  className="w-full max-h-40 object-cover rounded-sm border border-outline-variant/40"
                />
              ) : (
                <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                  add_photo_alternate
                </span>
              )}
              <span className="font-label text-label-sm text-on-surface">
                Ketuk untuk memilih foto
              </span>
              <span className="font-body text-label-sm text-on-surface-variant">{photoName}</span>
              <input type="file" accept="image/*" className="sr-only" onChange={handlePhoto} />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface">Catatan Lapangan</span>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={3}
              placeholder="Contoh: Tajuk rimbun, sudah dipupuk kompos."
              className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
            />
          </label>

          <button
            type="submit"
            disabled={busy || trees.length === 0}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent text-on-accent px-6 py-3 font-headline text-label-lg hover:opacity-90 active:scale-95 disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              save
            </span>
            {busy ? "Menyimpan…" : "Simpan Laporan Monitoring"}
          </button>
        </form>

        <div className="xl:col-span-7 rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-5 sm:p-6 shadow-sm flex flex-col gap-4">
          <SectionHeading
            title="Riwayat & Moderasi"
            subtitle="Urut dari laporan terbaru. Hapus laporan tidak valid atau blur."
            action={
              <span className="rounded-full bg-surface-container px-3 py-1 font-label text-label-sm text-on-surface whitespace-nowrap">
                {entries.length} laporan
              </span>
            }
          />

          {entries.length === 0 ? (
            <EmptyState
              icon="monitoring"
              title="Belum ada laporan"
              description="Laporan monitoring akan tampil di sini."
            />
          ) : (
            <ul className="flex flex-col gap-3">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="rounded-lg bg-surface-container-low border border-outline-variant/40 p-3.5 flex gap-3 items-start"
                >
                  {entry.photo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={entry.photo_url}
                      alt={`Foto monitoring ${entry.tree_id}`}
                      className="w-20 h-20 rounded-sm object-cover shrink-0 bg-surface-container border border-outline-variant/30"
                    />
                  ) : null}
                  <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-mono-sm text-on-surface tabular-nums">
                          {entry.tree_id}
                        </p>
                        <p className="font-body text-label-sm text-on-surface-variant">
                          {formatDateLabel(entry.created_at)}
                        </p>
                      </div>
                      <Badge tone={statusTone(entry.condition)}>{entry.condition}</Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-accent-soft text-on-accent-soft px-2.5 py-0.5 font-mono text-mono-sm tabular-nums">
                        {entry.height_cm} cm
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDelete(entry)}
                        className="inline-flex items-center gap-1 rounded-full border border-error/50 text-error px-2.5 py-0.5 font-label text-label-sm hover:bg-error/10"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          delete
                        </span>
                        Hapus
                      </button>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {entry.notes}
                    </p>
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

