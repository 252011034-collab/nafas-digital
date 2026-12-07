"use client";

import { useEffect, useRef, useState } from "react";
import type { Condition } from "./TreePassportPreview";

interface LaporTumbuhModalProps {
  isOpen: boolean;
  defaultTreeId: string;
  onClose: () => void;
  onSubmitReport: (data: {
    treeId: string;
    height: string;
    condition: Condition;
    notes: string;
    photoDataUrl: string;
  }) => void;
}

const CONDITIONS: Condition[] = ["Sehat", "Butuh Perawatan", "Mati / Perlu Ganti"];

export function LaporTumbuhModal({
  isOpen,
  defaultTreeId,
  onClose,
  onSubmitReport,
}: LaporTumbuhModalProps) {
  const [pin, setPin] = useState("1234");
  const [treeId, setTreeId] = useState(defaultTreeId);
  const [height, setHeight] = useState("94");
  const [condition, setCondition] = useState<Condition>("Sehat");
  const [notes, setNotes] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setPin("1234");
      setTreeId(defaultTreeId);
      setHeight("94");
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() !== "1234") {
      setError("PIN Petugas tidak sesuai.");
      return;
    }
    setError("");
    onSubmitReport({
      treeId: (treeId || "ND-2027-001").trim().toUpperCase(),
      height: (height || "94").trim(),
      condition,
      notes: notes.trim() || "Daun tumbuh subur, tanah lembap.",
      photoDataUrl,
    });
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-primary/50 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lapor-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg mx-auto my-auto rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-4 sm:p-6 shadow-xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2
              id="lapor-modal-title"
              className="font-headline text-title-lg text-on-surface"
              data-design-text-token="title-lg"
            >
              Lapor Tumbuh &amp; Foto Pohon
            </h2>
            <p
              className="font-body text-label-sm text-on-surface-variant"
              data-design-text-token="label-sm"
            >
              Pembaruan lapangan oleh petugas atau kelompok tani
            </p>
          </div>
          <button
            onClick={onClose}
            type="button"
            aria-label="Tutup formulir"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface" data-design-text-token="label-sm">
                Masukan PIN Petugas
              </span>
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                type="password"
                placeholder="Masukkan PIN Petugas"
                required
                className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-accent/30"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface" data-design-text-token="label-sm">
                ID Pohon
              </span>
              <input
                value={treeId}
                onChange={(e) => setTreeId(e.target.value)}
                type="text"
                list="tree-id-options"
                placeholder="ND-2027-001"
                required
                className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-accent/30"
              />
              <datalist id="tree-id-options">
                <option value="ND-2027-001" />
                <option value="ND-ARJ-0042" />
              </datalist>
            </label>
          </div>

          {/* Upload Foto Pohon */}
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface" data-design-text-token="label-sm">
              Upload Foto Pohon
            </span>
            {!photoDataUrl ? (
              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className="cursor-pointer rounded-md border border-dashed border-primary/50 bg-surface-container-low p-4 flex flex-col items-center justify-center gap-1.5 text-center hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                  photo_camera
                </span>
                <span className="font-label text-label-sm text-on-surface" data-design-text-token="label-sm">
                  Seret foto ke sini atau ketuk untuk unggah
                </span>
                <span className="font-body text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
                  Mendukung kamera ponsel (JPG, PNG)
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
              <div className="relative rounded-md overflow-hidden border border-outline-variant/50 bg-surface-container">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photoDataUrl}
                  alt="Pratinjau foto pohon"
                  className="w-full h-36 object-cover"
                />
                <button
                  onClick={handleRemovePhoto}
                  type="button"
                  className="absolute top-2 right-2 rounded-full bg-primary text-on-primary px-3 py-1 font-label text-label-sm inline-flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
                    delete
                  </span>
                  Hapus
                </button>
              </div>
            )}
          </div>

          {/* Tinggi Pohon */}
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface" data-design-text-token="label-sm">
              Tinggi Pohon Saat Ini (cm)
            </span>
            <input
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              type="number"
              min={1}
              placeholder="85"
              required
              className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-mono text-mono-sm text-on-surface tabular-nums focus:border-primary focus:ring-accent/30"
            />
          </label>

          {/* Kondisi Pohon */}
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface" data-design-text-token="label-sm">
              Kondisi Pohon
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-label="Kondisi Pohon">
              {CONDITIONS.map((c) => {
                const isSelected = condition === c;
                let className =
                  "rounded-full px-3 py-2.5 sm:py-2 font-label text-[12px] sm:text-label-sm border text-center transition-colors leading-snug ";
                let style: React.CSSProperties | undefined;
                if (isSelected && c === "Sehat") {
                  className += "border-accent bg-accent text-on-accent";
                } else if (isSelected && c === "Butuh Perawatan") {
                  className += "border-[#F59E0B]";
                  style = { backgroundColor: "#FEF3C7", color: "#92400E", borderColor: "#F59E0B" };
                } else if (isSelected && c === "Mati / Perlu Ganti") {
                  className += "border-error bg-error text-on-error";
                } else {
                  className += "border-outline-variant bg-surface text-on-surface";
                }
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCondition(c)}
                    className={className}
                    style={style}
                    aria-pressed={isSelected}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Catatan Lapangan */}
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface" data-design-text-token="label-sm">
              Catatan Lapangan
            </span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="Contoh: Daun tumbuh subur, tanah lembap"
              className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-accent/30"
            />
          </label>

          {error && (
            <p className="font-body text-label-sm text-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent text-on-accent px-5 py-3 font-headline text-label-lg transition-transform duration-150 hover:opacity-90 active:scale-95"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              send
            </span>
            <span data-design-text-token="label-lg">Kirim Laporan &amp; Foto</span>
          </button>
        </form>
      </div>
    </div>
  );
}
