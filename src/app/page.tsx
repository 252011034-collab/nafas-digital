"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { adminService } from "@/lib/adminService";
import type { TreeWithProgress } from "@/types/admin";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StatsSection } from "@/components/StatsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { RegionExplorerSection } from "@/components/RegionExplorerSection";
import { TreePassportPreview } from "@/components/TreePassportPreview";
import { DonationSection } from "@/components/DonationSection";
import { PartnersSection } from "@/components/PartnersSection";
import { Footer } from "@/components/Footer";
import { DonasiModal } from "@/components/DonasiModal";
import { Toast } from "@/components/Toast";

export default function Home() {
  const [passportTree, setPassportTree] = useState<TreeWithProgress | null>(null);
  const [passportLoading, setPassportLoading] = useState(true);
  const [passportError, setPassportError] = useState("");
  const [isDonasiOpen, setIsDonasiOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [heroSearchValue, setHeroSearchValue] = useState("");
  const [searchFeedback, setSearchFeedback] = useState("");

  const passportRef = useRef<HTMLElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const loadLatestTree = async () => {
    setPassportLoading(true);
    setPassportError("");
    try {
      const trees = await adminService.getTrees();
      if (trees.length === 0) {
        setPassportTree(null);
      } else {
        setPassportTree(await adminService.getPublicTree(trees[0].id));
      }
    } catch (err) {
      setPassportError(err instanceof Error ? err.message : "Gagal memuat data pohon.");
    } finally {
      setPassportLoading(false);
    }
  };

  useEffect(() => {
    loadLatestTree();
  }, []);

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

  const handleSearch = async (id: string) => {
    const cleanId = id.trim().toUpperCase();
    if (!cleanId) {
      setSearchFeedback("Masukkan ID pohon terlebih dahulu.");
      return;
    }
    setHeroSearchValue(cleanId);
    setPassportLoading(true);
    setPassportError("");
    try {
      const found = await adminService.getPublicTree(cleanId);
      if (!found) {
        setSearchFeedback(`ID Pohon ${cleanId} tidak ditemukan.`);
      } else {
        setPassportTree(found);
        setSearchFeedback(`Menampilkan KTP Pohon untuk ID ${found.id}.`);
      }
      window.requestAnimationFrame(() => scrollToPassport());
    } catch (err) {
      setPassportError(err instanceof Error ? err.message : "Gagal mencari pohon.");
    } finally {
      setPassportLoading(false);
    }
  };

  const handleSelectRegion = async (region_id: string, regionName: string) => {
    setPassportLoading(true);
    setPassportError("");
    try {
      const trees = await adminService.getTrees();
      const regionTree = trees.find((item) => item.region_id === region_id);
      if (!regionTree) {
        setSearchFeedback(`Belum ada pohon terdaftar di ${regionName}.`);
      } else {
        setPassportTree(await adminService.getPublicTree(regionTree.id));
        setHeroSearchValue(regionTree.id);
        setSearchFeedback(`Menampilkan spesimen dari ${regionName}.`);
      }
      window.requestAnimationFrame(() => scrollToPassport());
    } catch (err) {
      setPassportError(err instanceof Error ? err.message : "Gagal memuat pohon wilayah.");
    } finally {
      setPassportLoading(false);
    }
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
            tree={passportTree}
            loading={passportLoading}
            error={passportError}
            onReloadLatest={loadLatestTree}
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

