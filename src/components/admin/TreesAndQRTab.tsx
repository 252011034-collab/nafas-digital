"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { QRCodeCanvas } from "qrcode.react";
import { adminService, formatShortDate } from "@/lib/adminService";
import type { Region, TreeStatus, TreeView } from "@/types/admin";
import {
  Badge,
  EmptyState,
  Feedback,
  LoadingState,
  SectionHeading,
  statusTone,
} from "./ui";

const STATUS_OPTIONS: TreeStatus[] = [
  "Sehat",
  "Butuh Perawatan",
  "Mati / Perlu Ganti",
  "Menunggu Penanaman",
];

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function triggerDownload(canvas: HTMLCanvasElement, id: string) {
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = `QR-${id}.png`;
  link.click();
}

export function TreesAndQRTab() {
  const [trees, setTrees] = useState<TreeView[] | null>(null);
  const [regions, setRegions] = useState<Region[]>([]);
  const [origin, setOrigin] = useState("");

  const [treeId, setTreeId] = useState("");
  const [species, setSpecies] = useState("");
  const [latin, setLatin] = useState("");
  const [donor, setDonor] = useState("");
  const [regionId, setRegionId] = useState("");
  const [lat, setLat] = useState("-7.7533");
  const [lng, setLng] = useState("112.5967");
  const [plantedAt, setPlantedAt] = useState(todayIso());
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const [photoName, setPhotoName] = useState("Format JPG atau PNG, maks. 5 MB");

  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState<{ message: string; tone: "success" | "error" }>({
    message: "",
    tone: "success",
  });
  const [busy, setBusy] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [downloadId, setDownloadId] = useState<string | null>(null);

  const qrRef = useRef<HTMLDivElement>(null);
  const hiddenQrRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    try {
      const [treeList, regionList] = await Promise.all([
        adminService.getTrees(),
        adminService.getRegions(),
      ]);
      setTrees(treeList);
      setRegions(regionList);
      setRegionId((current) => current || regionList[0]?.id || "");
    } catch (error) {
      setTrees([]);
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal memuat data pohon.",
        tone: "error",
      });
    }
  }, []);

  useEffect(() => {
    load();
    adminService.generateTreeId().then(setTreeId).catch(() => undefined);
    setOrigin(
      process.env.NEXT_PUBLIC_SITE_URL ||
        (typeof window !== "undefined" ? window.location.origin : ""),
    );
  }, [load]);

  useEffect(() => {
    if (!downloadId || !origin) return;
    const timer = window.setTimeout(() => {
      const canvas = hiddenQrRef.current?.querySelector("canvas");
      if (canvas) triggerDownload(canvas, downloadId);
      setDownloadId(null);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [downloadId, origin]);

  const filtered = useMemo(() => {
    if (!trees) return [];
    const query = search.trim().toLowerCase();
    if (!query) return trees;
    return trees.filter(
      (tree) =>
        tree.id.toLowerCase().includes(query) ||
        tree.species_name.toLowerCase().includes(query) ||
        tree.donor_name.toLowerCase().includes(query) ||
        tree.regionName.toLowerCase().includes(query),
    );
  }, [trees, search]);

  const qrUrl = `${origin}/pohon/${encodeURIComponent(treeId || "preview")}`;

  function handleGenerateId() {
    adminService.generateTreeId().then((id) => {
      setTreeId(id);
      setFeedback({ message: `ID otomatis dibuat: ${id}`, tone: "success" });
    }).catch((error) => {
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal membuat ID pohon.",
        tone: "error",
      });
    });
  }

  function handleGps() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setFeedback({ message: "Perangkat tidak mendukung GPS.", tone: "error" });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLat(position.coords.latitude.toFixed(6));
        setLng(position.coords.longitude.toFixed(6));
        setFeedback({ message: "Koordinat GPS berhasil diambil.", tone: "success" });
      },
      () => {
        setFeedback({
          message: "Gagal mengambil GPS. Isi koordinat secara manual.",
          tone: "error",
        });
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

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
    setBusy(true);
    try {
      const tree = await adminService.createTree({
        id: treeId,
        species_name: species,
        scientific_name: latin,
        donor_name: donor,
        region_id: regionId,
        latitude: lat,
        longitude: lng,
        planted_date: plantedAt,
        initial_photo_url: photoDataUrl,
      });
      await load();
      const next = await adminService.generateTreeId();
      setTreeId(next);
      setSpecies("");
      setLatin("");
      setDonor("");
      setPhotoDataUrl("");
      setPhotoName("Format JPG atau PNG, maks. 5 MB");
      setFeedback({
        message: `Pohon ${tree.id} berhasil didaftarkan. QR Code siap diunduh.`,
        tone: "success",
      });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal menyimpan pohon.",
        tone: "error",
      });
    } finally {
      setBusy(false);
    }
  }

  function handleDownloadPreview() {
    const canvas = qrRef.current?.querySelector("canvas");
    if (canvas) triggerDownload(canvas, treeId || "preview");
  }

  async function handleStatusChange(tree: TreeView, status: TreeStatus) {
    setBusyId(tree.id);
    try {
      await adminService.updateTreeStatus(tree.id, status);
      await load();
      setFeedback({ message: `Status ${tree.id} diperbarui.`, tone: "success" });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal memperbarui status.",
        tone: "error",
      });
    } finally {
      setBusyId(null);
    }
  }

  if (!trees) return <LoadingState label="Memuat data pohon…" />;

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading
        title="Registrasi Pohon & Generator QR"
        subtitle="Daftarkan bibit baru dan hasilkan plang KTP Pohon siap cetak."
      />

      <Feedback message={feedback.message} tone={feedback.tone} />

      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="xl:col-span-7 rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-5 sm:p-6 shadow-sm flex flex-col gap-4"
        >
          <div>
            <h3 className="font-headline text-title-md text-on-surface">Form Tambah Pohon Baru</h3>
            <p className="font-body text-label-sm text-on-surface-variant mt-0.5">
              Lengkapi identitas bibit untuk membuat paspor digital.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="tree-id" className="font-label text-label-sm text-on-surface">
              ID Pohon
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="tree-id"
                type="text"
                value={treeId}
                onChange={(event) => setTreeId(event.target.value)}
                required
                className="w-full rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-mono text-mono-md text-on-surface focus:border-primary focus:ring-accent/30"
              />
              <button
                type="button"
                onClick={handleGenerateId}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-container border border-outline-variant text-on-surface px-4 py-2.5 font-headline text-label-sm shrink-0 whitespace-nowrap hover:bg-surface-container-high"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  autorenew
                </span>
                Generate Otomatis
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface">Nama Spesies</span>
              <input
                type="text"
                value={species}
                onChange={(event) => setSpecies(event.target.value)}
                placeholder="Contoh: Alpukat Aligator"
                required
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface">Nama Latin</span>
              <input
                type="text"
                value={latin}
                onChange={(event) => setLatin(event.target.value)}
                placeholder="Contoh: Persea americana"
                required
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface italic focus:border-primary focus:ring-accent/30"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface">Nama Donatur</span>
              <input
                type="text"
                value={donor}
                onChange={(event) => setDonor(event.target.value)}
                placeholder="Nama donatur atau lembaga"
                required
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface">Wilayah Tanam</span>
              <select
                value={regionId}
                onChange={(event) => setRegionId(event.target.value)}
                required
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
              >
                {regions.length === 0 ? (
                  <option value="">Belum ada wilayah konservasi</option>
                ) : (
                  regions.map((region) => (
                    <option key={region.id} value={region.id}>
                      {region.name}
                    </option>
                  ))
                )}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface">Tanggal Tanam</span>
            <input
              type="date"
              value={plantedAt}
              onChange={(event) => setPlantedAt(event.target.value)}
              required
              className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-label-sm text-on-surface">Koordinat GPS</span>
              <button
                type="button"
                onClick={handleGps}
                className="inline-flex items-center gap-1 rounded-full bg-surface-container px-3 py-1 font-label text-label-sm text-primary hover:bg-surface-container-high"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  my_location
                </span>
                Ambil Lokasi GPS Saat Ini
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={lat}
                onChange={(event) => setLat(event.target.value)}
                aria-label="Latitude"
                placeholder="Latitude"
                required
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-mono text-mono-sm text-on-surface tabular-nums focus:border-primary focus:ring-accent/30"
              />
              <input
                type="text"
                value={lng}
                onChange={(event) => setLng(event.target.value)}
                aria-label="Longitude"
                placeholder="Longitude"
                required
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-mono text-mono-sm text-on-surface tabular-nums focus:border-primary focus:ring-accent/30"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface">Upload Foto Awal Pohon</span>
            <label className="cursor-pointer rounded-md border border-dashed border-primary/50 bg-surface-container-low p-4 flex flex-col items-center justify-center gap-2 text-center hover:bg-surface-container transition-colors">
              {photoDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photoDataUrl}
                  alt="Pratinjau foto pohon"
                  className="w-full max-h-44 object-cover rounded-sm border border-outline-variant/40"
                />
              ) : (
                <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                  photo_camera
                </span>
              )}
              <span className="font-label text-label-sm text-on-surface">
                Seret foto bibit atau ketuk untuk memilih
              </span>
              <span className="font-body text-label-sm text-on-surface-variant">{photoName}</span>
              <input type="file" accept="image/*" className="sr-only" onChange={handlePhoto} />
            </label>
          </div>

          <button
            type="submit"
            disabled={busy || regions.length === 0}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent text-on-accent px-6 py-3.5 font-headline text-label-lg hover:opacity-90 active:scale-95 disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              qr_code_2
            </span>
            {busy ? "Menyimpan…" : "Simpan Data & Buat QR Code"}
          </button>
        </form>

        <div className="xl:col-span-5 flex flex-col gap-4">
          <article className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-5 sm:p-6 shadow-sm flex flex-col items-center text-center gap-5">
            <div className="w-full flex items-center justify-between gap-2 border-b border-outline-variant/40 pb-3">
              <div className="inline-flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-sm bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    eco
                  </span>
                </span>
                <span className="font-headline text-title-md text-on-surface truncate">
                  Nafas Digital
                </span>
              </div>
              <span className="rounded-full bg-surface-container px-2.5 py-0.5 font-label text-label-sm text-on-surface whitespace-nowrap">
                Plang Siap Cetak
              </span>
            </div>

            <div ref={qrRef} className="p-4 rounded-md bg-surface-container-lowest border-2 border-primary">
              {origin ? (
                <QRCodeCanvas
                  value={qrUrl}
                  size={176}
                  level="H"
                  fgColor="#143A2A"
                  bgColor="#FFFFFF"
                  marginSize={2}
                  aria-label="QR Code KTP Pohon"
                />
              ) : (
                <div className="w-44 h-44 bg-surface-container animate-pulse rounded-sm" />
              )}
            </div>

            <div className="flex flex-col items-center gap-1.5 min-w-0">
              <span className="inline-flex items-center rounded-full bg-primary text-on-primary px-4 py-1 font-mono text-mono-md tabular-nums max-w-full truncate">
                {treeId || "ID-POHON"}
              </span>
              <h3 className="font-headline text-title-lg text-on-surface mt-1 break-words">
                {species || "Nama Spesies"}
              </h3>
              <p className="font-body text-label-sm text-on-surface-variant">
                Scan untuk pantau pertumbuhan
              </p>
              <p className="font-mono text-mono-sm text-outline break-all">{qrUrl}</p>
            </div>
          </article>

          <button
            type="button"
            onClick={handleDownloadPreview}
            disabled={!origin}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-4 py-3 font-headline text-label-sm hover:opacity-95 active:scale-95 disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            Unduh QR (PNG)
          </button>
        </div>
      </section>

      <section className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-5 sm:p-6 shadow-sm flex flex-col gap-4">
        <SectionHeading
          title="Daftar Pohon Terdaftar"
          subtitle="Cari pohon, buka KTP, unduh QR, atau ubah status."
          action={
            <div className="flex items-center gap-2 rounded-full bg-surface border border-outline-variant px-3.5 py-1.5">
              <span className="material-symbols-outlined text-on-surface-variant text-title-md" aria-hidden="true">
                search
              </span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Cari pohon"
                placeholder="Cari ID, spesies, donatur…"
                className="border-0 bg-transparent font-body text-label-sm text-on-surface placeholder:text-outline focus:ring-0 p-1 w-44 max-w-full"
              />
            </div>
          }
        />

        {filtered.length === 0 ? (
          <EmptyState
            icon="forest"
            title="Belum ada pohon"
            description="Daftarkan pohon baru melalui form di atas."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/50 text-on-surface-variant">
                  <th className="py-3 px-3 font-label text-label-sm whitespace-nowrap">ID Pohon</th>
                  <th className="py-3 px-3 font-label text-label-sm whitespace-nowrap">Spesies</th>
                  <th className="py-3 px-3 font-label text-label-sm whitespace-nowrap">Wilayah</th>
                  <th className="py-3 px-3 font-label text-label-sm whitespace-nowrap">Donatur</th>
                  <th className="py-3 px-3 font-label text-label-sm whitespace-nowrap">Status</th>
                  <th className="py-3 px-3 font-label text-label-sm text-right whitespace-nowrap">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {filtered.map((tree) => (
                  <tr key={tree.id} className="align-top hover:bg-surface-container-low/60">
                    <td className="py-3.5 px-3 font-mono text-mono-sm text-on-surface tabular-nums whitespace-nowrap">
                      {tree.id}
                    </td>
                    <td className="py-3.5 px-3">
                      <p className="font-body text-body-md text-on-surface">{tree.species_name}</p>
                      <p className="font-body text-label-sm text-on-surface-variant italic">
                        {tree.scientific_name}
                      </p>
                      <p className="font-body text-label-sm text-outline">
                        Tanam {formatShortDate(tree.planted_date)}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 font-body text-body-md text-on-surface-variant">
                      {tree.regionName}
                    </td>
                    <td className="py-3.5 px-3 font-body text-body-md text-on-surface">
                      {tree.donor_name}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex flex-col gap-1.5 min-w-[150px]">
                        <Badge tone={statusTone(tree.status)}>{tree.status}</Badge>
                        <select
                          aria-label={`Ubah status ${tree.id}`}
                          value={tree.status}
                          disabled={busyId === tree.id}
                          onChange={(event) =>
                            handleStatusChange(tree, event.target.value as TreeStatus)
                          }
                          className="rounded-md border border-outline-variant bg-surface px-2 py-1 font-label text-label-sm text-on-surface focus:border-primary focus:ring-accent/30 disabled:opacity-60"
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center justify-end gap-1.5 whitespace-nowrap">
                        <Link
                          href={`/pohon/${encodeURIComponent(tree.id)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-surface-container px-2.5 py-1 font-label text-label-sm text-primary hover:bg-surface-container-high"
                        >
                          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                            visibility
                          </span>
                          KTP
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDownloadId(tree.id)}
                          className="inline-flex items-center gap-1 rounded-full bg-surface-container px-2.5 py-1 font-label text-label-sm text-primary hover:bg-surface-container-high"
                        >
                          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                            qr_code_2
                          </span>
                          QR
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {downloadId && origin ? (
        <div ref={hiddenQrRef} className="fixed -left-[9999px] top-0" aria-hidden="true">
          <QRCodeCanvas
            value={`${origin}/pohon/${encodeURIComponent(downloadId)}`}
            size={512}
            level="H"
            fgColor="#143A2A"
            bgColor="#FFFFFF"
            marginSize={4}
          />
        </div>
      ) : null}
    </div>
  );
}

