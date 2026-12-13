"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Condition } from "@/types/admin";

interface LaporTumbuhModalProps {
  isOpen: boolean;
  defaultTreeId: string;
  officerPin: string;
  onClose: () => void;
  onSubmitReport: (data: {
    treeId: string;
    height: number;
    condition: Condition;
    notes: string;
    photoSrc: string;
  }) => Promise<void>;
}

const CONDITIONS: Condition[] = ["Sehat", "Butuh Perawatan", "Mati / Perlu Ganti"];
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function LaporTumbuhModal({
  isOpen,
  defaultTreeId,
  officerPin,
  onClose,
  onSubmitReport,
}: LaporTumbuhModalProps) {
  const [pin, setPin] = useState("");
  const [treeId, setTreeId] = useState(defaultTreeId);
  const [height, setHeight] = useState("");
  const [condition, setCondition] = useState<Condition>("Sehat");
  const [notes, setNotes] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setPin("");
      setTreeId(defaultTreeId);
      setHeight("");
      setCondition("Sehat");
      setNotes("");
      setPhotoDataUrl("");
      setError("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, [isOpen, defaultTreeId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === "string") setPhotoDataUrl(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleRemovePhoto = () => {
    setPhotoDataUrl("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!officerPin) {
      setError("PIN petugas belum diatur oleh admin.");
      return;
    }
    if (pin.trim() !== officerPin) {
      setError("PIN Petugas tidak sesuai.");
      return;
    }
    const heightValue = Number.parseFloat(height);
    if (!Number.isFinite(heightValue) || heightValue <= 0) {
      setError("Tinggi pohon harus lebih dari 0 cm.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await onSubmitReport({
        treeId: treeId.trim().toUpperCase(),
        height: heightValue,
        condition,
        notes: notes.trim(),
        photoSrc: photoDataUrl,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengirim laporan.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16211A]/60 backdrop-blur-sm p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lapor-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="w-full max-w-lg mx-auto rounded-sm bg-[#FFFFFF] border border-[#16211A]/15 p-6 sm:p-10 shadow-2xl flex flex-col gap-8 max-h-[95vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <h2
                  id="lapor-modal-title"
                  className="font-display text-2xl font-bold text-[#16211A] tracking-tight"
                >
                  Lapor Pembaruan Lapangan
                </h2>
                <p className="font-body text-sm text-[#4A5550] mt-2">
                  Dokumentasi botani berkala oleh petugas dan mitra tani.
                </p>
              </div>
              <button
                onClick={onClose}
                type="button"
                aria-label="Tutup"
                className="text-[#16211A]/40 hover:text-[#16211A]"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                    PIN Otoritas
                  </span>
                  <input
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    type="password"
                    placeholder="****"
                    required
                    className="rounded-sm border border-[#16211A]/15 bg-[#F6F5F0] px-4 py-3 font-mono text-sm focus:border-[#16211A] focus:ring-0 outline-none"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                    ID Spesimen
                  </span>
                  <input
                    value={treeId}
                    onChange={(e) => setTreeId(e.target.value)}
                    type="text"
                    placeholder="ND-2026-001"
                    required
                    className="rounded-sm border border-[#16211A]/15 bg-[#F6F5F0] px-4 py-3 font-mono text-sm focus:border-[#16211A] focus:ring-0 outline-none"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                  Dokumentasi Foto
                </span>
                {!photoDataUrl ? (
                  <label
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    className="cursor-pointer rounded-sm border border-dashed border-[#16211A]/20 bg-[#F6F5F0] p-8 flex flex-col items-center justify-center gap-3 text-center hover:bg-[#EFEEE9] transition-colors"
                  >
                    <span className="material-symbols-outlined text-[#16211A]/40 text-3xl">
                      add_a_photo
                    </span>
                    <span className="font-headline text-xs font-bold text-[#16211A]">
                      KETUK UNTUK UNGGAH FOTO
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="sr-only"
                      onChange={(e) => handleFile(e.target.files?.[0])}
                    />
                  </label>
                ) : (
                  <div className="relative rounded-sm overflow-hidden border border-[#16211A]/15">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photoDataUrl}
                      alt="Pratinjau"
                      className="w-full h-48 object-cover"
                    />
                    <button
                      onClick={handleRemovePhoto}
                      type="button"
                      className="absolute top-2 right-2 bg-[#16211A] text-white px-3 py-1 font-mono text-[10px] uppercase tracking-wider rounded-sm"
                    >
                      Ganti Foto
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                    Tinggi Batang (cm)
                  </span>
                  <input
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    type="number"
                    min={1}
                    placeholder="85"
                    required
                    className="rounded-sm border border-[#16211A]/15 bg-[#F6F5F0] px-4 py-3 font-mono text-sm focus:border-[#16211A] focus:ring-0 outline-none"
                  />
                </label>
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                    Status Kesehatan
                  </span>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value as Condition)}
                    className="rounded-sm border border-[#16211A]/15 bg-[#F6F5F0] px-4 py-3 font-headline text-sm font-bold focus:border-[#16211A] focus:ring-0 outline-none appearance-none"
                  >
                    {CONDITIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <label className="flex flex-col gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                  Catatan Lapangan
                </span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Amati warna daun, kekokohan batang, dan kelembapan tanah..."
                  className="rounded-sm border border-[#16211A]/15 bg-[#F6F5F0] px-4 py-3 font-body text-sm focus:border-[#16211A] focus:ring-0 outline-none"
                />
              </label>

              {error && (
                <p className="font-mono text-xs text-error font-bold uppercase tracking-widest">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#16211A] text-white py-4 font-headline text-sm font-bold uppercase tracking-[0.1em] rounded-sm transition-opacity hover:opacity-90 active:scale-95 mt-4 disabled:opacity-60"
              >
                {submitting ? "Mengirim…" : "Kirim Pembaruan Data"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
