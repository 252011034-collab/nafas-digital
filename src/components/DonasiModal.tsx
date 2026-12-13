"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { adminService } from "@/lib/adminService";
import type { Region } from "@/types/admin";

interface DonasiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

const QUICK_QTY = [1, 3, 5, 10];
const PRICE_PER_TREE = 150000;
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function DonasiModal({ isOpen, onClose, onSuccess }: DonasiModalProps) {
  const [regions, setRegions] = useState<Region[]>([]);
  const [loadingRegions, setLoadingRegions] = useState(false);
  const [donorName, setDonorName] = useState("");
  const [phone, setPhone] = useState("");
  const [regionId, setRegionId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [proofImage, setProofImage] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    setLoadingRegions(true);
    adminService
      .getRegions()
      .then((list) => {
        setRegions(list);
        setRegionId((current) => current || list[0]?.id || "");
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Gagal memuat wilayah."))
      .finally(() => setLoadingRegions(false));
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === "string") setProofImage(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !phone.trim()) {
      setError("Nama donatur dan nomor WhatsApp wajib diisi.");
      return;
    }
    if (!regionId) {
      setError("Wilayah penanaman belum tersedia.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await adminService.createDonation({
        donorName,
        phone,
        regionId,
        quantity,
        proofImage: proofImage || undefined,
        note,
      });
      setDonorName("");
      setPhone("");
      setQuantity(1);
      setProofImage("");
      setNote("");
      onClose();
      onSuccess("Terima kasih! Donasi dicatat dan menunggu verifikasi.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan donasi.");
    } finally {
      setSubmitting(false);
    }
  };

  const totalAmount = quantity * PRICE_PER_TREE;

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
          aria-labelledby="donasi-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="w-full max-w-lg mx-auto rounded-sm bg-white border border-[#16211A]/15 p-6 sm:p-8 shadow-2xl flex flex-col gap-6 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#16211A]/15 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2E4A36]">
                  Program Adopsi Pohon
                </span>
                <h2
                  id="donasi-modal-title"
                  className="font-display text-2xl font-bold text-[#16211A] tracking-tight mt-1"
                >
                  Formulir Donasi Bibit
                </h2>
              </div>
              <button
                onClick={onClose}
                type="button"
                aria-label="Tutup formulir donasi"
                className="text-[#16211A]/45 hover:text-[#16211A] p-1"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                    Nama Donatur / Instansi
                  </span>
                  <input
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    type="text"
                    placeholder="cth: Raka Pratama"
                    required
                    className="rounded-sm border border-[#16211A]/15 bg-[#F6F5F0] px-3.5 py-2.5 font-body text-sm text-[#16211A] focus:border-[#16211A] focus:ring-0 outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                    Nomor WhatsApp
                  </span>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                    placeholder="0812xxxxxxxx"
                    required
                    className="rounded-sm border border-[#16211A]/15 bg-[#F6F5F0] px-3.5 py-2.5 font-mono text-sm text-[#16211A] focus:border-[#16211A] focus:ring-0 outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                  Wilayah Penanaman
                </span>
                <select
                  value={regionId}
                  onChange={(e) => setRegionId(e.target.value)}
                  disabled={loadingRegions || regions.length === 0}
                  required
                  className="rounded-sm border border-[#16211A]/15 bg-[#F6F5F0] px-3.5 py-2.5 font-body text-sm text-[#16211A] focus:border-[#16211A] focus:ring-0 outline-none disabled:opacity-60"
                >
                  {loadingRegions ? (
                    <option value="">Memuat wilayah…</option>
                  ) : regions.length === 0 ? (
                    <option value="">Belum ada wilayah konservasi</option>
                  ) : (
                    regions.map((reg) => (
                      <option key={reg.id} value={reg.id}>
                        {reg.name}
                      </option>
                    ))
                  )}
                </select>
              </label>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                  Jumlah Bibit Pohon
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {QUICK_QTY.map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setQuantity(qty)}
                      className={`py-2 font-mono text-sm font-bold rounded-sm border transition-colors ${
                        quantity === qty
                          ? "bg-[#16211A] text-white border-[#16211A]"
                          : "bg-[#F6F5F0] text-[#16211A] border-[#16211A]/15 hover:border-[#16211A]"
                      }`}
                    >
                      {qty} Bibit
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between bg-[#F6F5F0] border border-[#16211A]/15 rounded-sm px-4 py-3 mt-1">
                  <span className="font-body text-xs text-[#4A5550]">
                    Total Donasi ({quantity} × Rp150.000)
                  </span>
                  <span className="font-mono text-base font-bold text-[#16211A] tabular-nums">
                    Rp {totalAmount.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                  Bukti Transfer (Opsional)
                </span>
                <label className="cursor-pointer rounded-sm border border-dashed border-[#16211A]/20 bg-[#F6F5F0] px-4 py-3 flex items-center justify-between hover:bg-[#EFEEE9] transition-colors">
                  <span className="font-body text-xs text-[#4A5550]">
                    {proofImage ? "Bukti transfer siap dikirim" : "Unggah foto bukti transfer (JPG/PNG)"}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#16211A]">
                    {proofImage ? "Ganti" : "Pilih File"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A5550]">
                  Pesan / Dedikasi (Opsional)
                </span>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder="Contoh: Atas nama Keluarga Besar..."
                  className="rounded-sm border border-[#16211A]/15 bg-[#F6F5F0] px-3.5 py-2 font-body text-sm text-[#16211A] focus:border-[#16211A] focus:ring-0 outline-none"
                />
              </label>

              {error && (
                <p className="font-mono text-xs text-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting || regions.length === 0}
                className="w-full bg-[#16211A] text-white py-3.5 font-headline text-sm font-bold rounded-sm transition-opacity hover:opacity-90 active:scale-95 disabled:opacity-60"
              >
                {submitting ? "Memproses..." : "Kirim Konfirmasi Donasi"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
