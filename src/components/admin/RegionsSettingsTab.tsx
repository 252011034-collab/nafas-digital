"use client";

import { useCallback, useEffect, useState } from "react";
import { adminService } from "@/lib/adminService";
import type { AdminUser, Region, RegionInput } from "@/types/admin";
import {
  EmptyState,
  Feedback,
  LoadingState,
  Modal,
  SectionHeading,
} from "./ui";

const EMPTY_REGION: RegionInput = {
  name: "",
  regency: "",
  caretaker: "",
  latitude: "",
  longitude: "",
  image_url: "",
};

export function RegionsSettingsTab({
  user,
  onLogout,
}: {
  user: AdminUser;
  onLogout: () => void;
}) {
  const [regions, setRegions] = useState<Region[] | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; tone: "success" | "error" }>({
    message: "",
    tone: "success",
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<RegionInput>(EMPTY_REGION);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      setRegions(await adminService.getRegions());
    } catch (error) {
      setRegions([]);
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal memuat wilayah.",
        tone: "error",
      });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function openAdd() {
    setEditingId(null);
    setForm(EMPTY_REGION);
    setModalOpen(true);
  }

  function openEdit(region: Region) {
    setEditingId(region.id);
    setForm({
      id: region.id,
      name: region.name,
      regency: region.regency,
      caretaker: region.caretaker,
      latitude: region.latitude,
      longitude: region.longitude,
      image_url: region.image_url,
    });
    setModalOpen(true);
  }

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !form.regency.trim() || !form.caretaker.trim() || !form.latitude.trim() || !form.longitude.trim()) {
      setFeedback({ message: "Semua kolom wilayah wajib diisi.", tone: "error" });
      return;
    }
    setSaving(true);
    try {
      await adminService.upsertRegion({ ...form, id: editingId ?? undefined });
      await load();
      setModalOpen(false);
      setFeedback({
        message: editingId ? "Wilayah berhasil diperbarui." : "Wilayah baru berhasil ditambahkan.",
        tone: "success",
      });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : "Gagal menyimpan wilayah.",
        tone: "error",
      });
    } finally {
      setSaving(false);
    }
  }

  if (!regions) return <LoadingState label="Memuat wilayah…" />;

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading
        title="Wilayah & Pengaturan Akses"
        subtitle="Kelola lokasi tanam, kelompok tani mitra, dan akses petugas lapangan."
        action={
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent text-on-accent px-4 py-2 font-headline text-label-sm hover:opacity-90"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add_location_alt
            </span>
            Tambah Wilayah
          </button>
        }
      />

      <Feedback message={feedback.message} tone={feedback.tone} />

      <section className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-5 sm:p-6 shadow-sm flex flex-col gap-4">
        <SectionHeading
          title="Kelola Wilayah Tanam"
          subtitle="Daftar wilayah beserta koordinat dan kelompok tani mitra."
        />

        {regions.length === 0 ? (
          <EmptyState
            icon="map"
            title="Belum ada wilayah"
            description="Tambahkan wilayah tanam pertama."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/50 text-on-surface-variant">
                  <th className="py-3 px-3 font-label text-label-sm whitespace-nowrap">Wilayah</th>
                  <th className="py-3 px-3 font-label text-label-sm whitespace-nowrap">
                    Kabupaten/Kota
                  </th>
                  <th className="py-3 px-3 font-label text-label-sm whitespace-nowrap">Koordinat</th>
                  <th className="py-3 px-3 font-label text-label-sm whitespace-nowrap">
                    Kelompok Tani Mitra
                  </th>
                  <th className="py-3 px-3 font-label text-label-sm text-right whitespace-nowrap">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {regions.map((region) => (
                  <tr key={region.id} className="hover:bg-surface-container-low/60">
                    <td className="py-3.5 px-3 font-headline text-label-lg text-on-surface">
                      {region.name}
                    </td>
                    <td className="py-3.5 px-3 font-body text-body-md text-on-surface-variant">
                      {region.regency}
                    </td>
                    <td className="py-3.5 px-3 font-mono text-mono-sm text-on-surface tabular-nums whitespace-nowrap">
                      {region.latitude}, {region.longitude}
                    </td>
                    <td className="py-3.5 px-3 font-body text-body-md text-on-surface">
                      {region.caretaker}
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => openEdit(region)}
                        className="inline-flex items-center gap-1 rounded-full bg-surface-container px-2.5 py-1 font-label text-label-sm text-primary hover:bg-surface-container-high"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          edit
                        </span>
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-xl bg-primary text-on-primary p-5 sm:p-6 shadow-sm flex flex-col gap-5">
        <div>
          <h3 className="font-headline text-title-lg">Sesi Admin</h3>
          <p className="font-body text-label-sm text-primary-container mt-1">
            Masuk sebagai {user.name} ({user.email}).
          </p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-lowest text-primary px-5 py-3 font-headline text-label-lg hover:bg-surface-container active:scale-95"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">logout</span>
          Keluar dari Panel Admin
        </button>
      </section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Wilayah Tanam" : "Tambah Wilayah Tanam"}
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-full bg-surface-container px-4 py-2 font-label text-label-sm text-on-surface hover:bg-surface-container-high"
            >
              Batal
            </button>
            <button
              type="submit"
              form="region-form"
              disabled={saving}
              className="rounded-full bg-accent text-on-accent px-4 py-2 font-headline text-label-sm hover:opacity-90 disabled:opacity-60"
            >
              {saving ? "Menyimpan…" : "Simpan Wilayah"}
            </button>
          </>
        }
      >
        <form id="region-form" onSubmit={handleSave} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface">Nama Wilayah</span>
            <input
              type="text"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Contoh: Lereng Gunung Arjuno"
              required
              className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface">Kabupaten / Kota</span>
            <input
              type="text"
              value={form.regency}
              onChange={(event) => setForm({ ...form, regency: event.target.value })}
              placeholder="Contoh: Kabupaten Malang"
              required
              className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface">Kelompok Tani Mitra</span>
            <input
              type="text"
              value={form.caretaker}
              onChange={(event) => setForm({ ...form, caretaker: event.target.value })}
              placeholder="Contoh: Kelompok Tani Arjuno Makmur"
              required
              className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface">Latitude</span>
              <input
                type="text"
                value={form.latitude}
                onChange={(event) => setForm({ ...form, latitude: event.target.value })}
                placeholder="-7.7533"
                required
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-accent/30"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface">Longitude</span>
              <input
                type="text"
                value={form.longitude}
                onChange={(event) => setForm({ ...form, longitude: event.target.value })}
                placeholder="112.5967"
                required
                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-accent/30"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface">URL Foto Wilayah</span>
            <input
              type="url"
              value={form.image_url}
              onChange={(event) => setForm({ ...form, image_url: event.target.value })}
              placeholder="https://..."
              className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
            />
          </label>
        </form>
      </Modal>
    </div>
  );
}
