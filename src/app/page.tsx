"use client";

import { useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StatsSection } from "@/components/StatsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { RegionExplorerSection } from "@/components/RegionExplorerSection";
import { TreePassportPreview } from "@/components/TreePassportPreview";
import type { Condition, MonitoringItem } from "@/components/TreePassportPreview";
import { DonationSection } from "@/components/DonationSection";
import { PartnersSection } from "@/components/PartnersSection";
import { Footer } from "@/components/Footer";
import { DonasiModal } from "@/components/DonasiModal";
import { Toast } from "@/components/Toast";

const DEFAULT_MONITORING: MonitoringItem[] = [
  {
    id: "default-1",
    height: "85",
    condition: "Sehat",
    notes: "Tajuk daun rimbun, batang kokoh.",
    photoSrc: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Home() {
  const [passportId, setPassportId] = useState("ND-2027-001");
  const [passportStatus] = useState<Condition>("Sehat");
  const [passportPhoto] = useState("https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1000&q=80");
  const [monitoringItems] = useState<MonitoringItem[]>(DEFAULT_MONITORING);
  const [isDonasiOpen, setIsDonasiOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("Terima kasih! Donasi dicatat.");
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

  const handleSelectRegion = (regionName: string) => {
    setSearchFeedback(`Wilayah ${regionName} dipilih. Memuat spesimen representatif...`);
    handleSearch("ND-2027-001");
  };

  const handlePreviewSample = () => {
    handleSearch("ND-2027-001");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#16211A] overflow-x-clip">
        <Navbar />

        <main className="flex-1">
          <HeroSection
            searchValue={heroSearchValue}
            onSearchValueChange={setHeroSearchValue}
            onSearch={handleSearch}
            onOpenDonasi={() => setIsDonasiOpen(true)}
            feedback={searchFeedback}
          />
          <StatsSection />
          <HowItWorksSection />
          <RegionExplorerSection onSelectRegion={handleSelectRegion} />
          <TreePassportPreview
            cardRef={passportRef}
            passportId={passportId}
            passportStatus={passportStatus}
            passportPhoto={passportPhoto}
            monitoringItems={monitoringItems}
            onPreviewSample={handlePreviewSample}
          />
          <DonationSection onOpenDonasi={() => setIsDonasiOpen(true)} />
          <PartnersSection />
        </main>

        <Footer />

        <Toast message={toastMessage} visible={toastVisible} />

        <DonasiModal
          isOpen={isDonasiOpen}
          onClose={() => setIsDonasiOpen(false)}
          onSuccess={showToast}
        />
      </div>
    </MotionConfig>
  );
}
