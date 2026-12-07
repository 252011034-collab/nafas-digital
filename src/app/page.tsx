"use client";

import { useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StatsSection } from "@/components/StatsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { TreePassportPreview } from "@/components/TreePassportPreview";
import type { Condition, MonitoringItem } from "@/components/TreePassportPreview";
import { PartnersSection } from "@/components/PartnersSection";
import { Footer } from "@/components/Footer";
import { LaporTumbuhModal } from "@/components/LaporTumbuhModal";
import { Toast } from "@/components/Toast";

const DEFAULT_MONITORING: MonitoringItem[] = [
  {
    id: "default-1",
    height: "85",
    condition: "Sehat",
    notes: "Tajuk daun rimbun, batang kokoh.",
    photoSrc: "/images/timeline_bulan_6.jpg",
  },
];

export default function Home() {
  const [passportId, setPassportId] = useState("ND-2027-001");
  const [passportStatus, setPassportStatus] = useState<Condition>("Sehat");
  const [passportPhoto, setPassportPhoto] = useState("/images/tree_passport_sample.jpg");
  const [monitoringItems, setMonitoringItems] = useState<MonitoringItem[]>(DEFAULT_MONITORING);
  const [isLaporOpen, setIsLaporOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("Laporan berhasil dikirim!");
  const [toastVisible, setToastVisible] = useState(false);
  const [heroSearchValue, setHeroSearchValue] = useState("");
  const [searchFeedback, setSearchFeedback] = useState("");

  const passportRef = useRef<HTMLElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const scrollToPassport = () => {
    passportRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 4000);
  };

  const handleSearch = (id: string) => {
    const cleanId = id.trim().toUpperCase() || "ND-2027-001";
    setPassportId(cleanId);
    setHeroSearchValue(cleanId);
    setSearchFeedback(`Menampilkan KTP Pohon untuk ID ${cleanId}.`);
    window.requestAnimationFrame(() => scrollToPassport());
  };

  const handlePreviewSample = () => {
    handleSearch("ND-2027-001");
  };

  const handleOpenLapor = () => {
    setIsLaporOpen(true);
  };

  const handleCloseLapor = () => {
    setIsLaporOpen(false);
  };

  const handleSubmitReport = (data: {
    treeId: string;
    height: string;
    condition: Condition;
    notes: string;
    photoDataUrl: string;
  }) => {
    setPassportId(data.treeId);
    setPassportStatus(data.condition);
    if (data.photoDataUrl) {
      setPassportPhoto(data.photoDataUrl);
    }

    const newItem: MonitoringItem = {
      id: `report-${Date.now()}`,
      height: data.height,
      condition: data.condition,
      notes: data.notes,
      photoSrc: data.photoDataUrl || "/images/timeline_bulan_6.jpg",
      isNew: true,
    };

    setMonitoringItems((prev) => [newItem, ...prev]);
    setIsLaporOpen(false);
    showToast("Laporan berhasil dikirim!");
    window.requestAnimationFrame(() => scrollToPassport());
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenLapor={handleOpenLapor} />

      <main className="flex-1">
        <HeroSection
          searchValue={heroSearchValue}
          onSearchValueChange={setHeroSearchValue}
          onSearch={handleSearch}
          feedback={searchFeedback}
        />
        <StatsSection />
        <HowItWorksSection />
        <TreePassportPreview
          cardRef={passportRef}
          passportId={passportId}
          passportStatus={passportStatus}
          passportPhoto={passportPhoto}
          monitoringItems={monitoringItems}
          onPreviewSample={handlePreviewSample}
          onOpenLapor={handleOpenLapor}
        />
        <PartnersSection />
      </main>

      <Footer />

      <Toast message={toastMessage} visible={toastVisible} />

      <LaporTumbuhModal
        isOpen={isLaporOpen}
        defaultTreeId={passportId}
        onClose={handleCloseLapor}
        onSubmitReport={handleSubmitReport}
      />
    </div>
  );
}
