import type {
  AdminDatabase,
  AdminSettings,
  DashboardOverview,
  Donation,
  MonitoringEntry,
  NewMonitoringInput,
  NewTreeInput,
  Region,
  RegionInput,
  Tree,
  TreeStatus,
  TreeWithProgress,
} from "@/types/admin";

/**
 * Service layer admin. Semua method async agar bisa langsung diganti
 * panggilan Supabase/Firebase tanpa mengubah komponen.
 * Saat ini persistensi memakai localStorage (demo, per-browser).
 */

const DB_KEY = "nafas-admin-db-v1";

const SAMPLE_PHOTO = "/images/tree_passport_sample.jpg";
const PROOF_PHOTO = "/images/receipt_sample.svg";

function seedRegions(): Region[] {
  return [
    {
      id: "reg-arjuno",
      name: "Lereng Gunung Arjuno",
      regency: "Kabupaten Malang",
      coordinates: "-7.7533, 112.5967",
      farmerGroup: "Kelompok Tani Arjuno Makmur",
    },
    {
      id: "reg-dampit",
      name: "Wilayah Dampit",
      regency: "Kabupaten Malang",
      coordinates: "-8.2120, 112.7480",
      farmerGroup: "Poktan Dampit Hijau",
    },
    {
      id: "reg-pujon",
      name: "Kawasan Pujon",
      regency: "Kabupaten Malang",
      coordinates: "-7.8340, 112.4650",
      farmerGroup: "Poktan Pujon Lestari",
    },
    {
      id: "reg-batu",
      name: "Kota Batu",
      regency: "Kota Batu",
      coordinates: "-7.8670, 112.5230",
      farmerGroup: "Komunitas Tani Batu Asri",
    },
  ];
}

function seedTrees(): Tree[] {
  return [
    {
      id: "ND-2027-001",
      species: "Cempaka Putih",
      latin: "Michelia alba",
      donor: "Raka Pratama",
      regionId: "reg-arjuno",
      regionName: "Lereng Gunung Arjuno",
      lat: "-7.7533",
      lng: "112.5967",
      plantedAt: "2026-05-12",
      caretaker: "Kelompok Tani Arjuno Makmur",
      status: "Sehat",
      photoSrc: SAMPLE_PHOTO,
      co2KgPerYear: 18,
      heightCm: 85,
    },
    {
      id: "ND-ARJ-0042",
      species: "Alpukat Aligator",
      latin: "Persea americana",
      donor: "Budi Santoso",
      regionId: "reg-arjuno",
      regionName: "Lereng Gunung Arjuno",
      lat: "-7.7541",
      lng: "112.5982",
      plantedAt: "2026-06-03",
      caretaker: "Kelompok Tani Arjuno Makmur",
      status: "Sehat",
      photoSrc: SAMPLE_PHOTO,
      co2KgPerYear: 21,
      heightCm: 60,
    },
    {
      id: "ND-DMP-0108",
      species: "Kopi Robusta",
      latin: "Coffea canephora",
      donor: "Cempaka Foundation",
      regionId: "reg-dampit",
      regionName: "Wilayah Dampit",
      lat: "-8.2120",
      lng: "112.7480",
      plantedAt: "2026-04-18",
      caretaker: "Poktan Dampit Hijau",
      status: "Sehat",
      photoSrc: SAMPLE_PHOTO,
      co2KgPerYear: 12,
      heightCm: 45,
    },
    {
      id: "ND-PJN-0074",
      species: "Pinus Merkusii",
      latin: "Pinus merkusii",
      donor: "Institut Asia Malang",
      regionId: "reg-pujon",
      regionName: "Kawasan Pujon",
      lat: "-7.8340",
      lng: "112.4650",
      plantedAt: "2026-03-10",
      caretaker: "Poktan Pujon Lestari",
      status: "Butuh Perawatan",
      photoSrc: SAMPLE_PHOTO,
      co2KgPerYear: 25,
      heightCm: 72,
    },
    {
      id: "ND-2027-005",
      species: "Durian Montong",
      latin: "Durio zibethinus",
      donor: "Komunitas Sepeda Malang",
      regionId: "reg-batu",
      regionName: "Kota Batu",
      lat: "-7.8670",
      lng: "112.5230",
      plantedAt: "2026-01-21",
      caretaker: "Komunitas Tani Batu Asri",
      status: "Sehat",
      photoSrc: SAMPLE_PHOTO,
      co2KgPerYear: 30,
      heightCm: 120,
      donationId: "don-004",
    },
    {
      id: "ND-2027-006",
      species: "Mahoni",
      latin: "Swietenia mahagoni",
      donor: "PT Hijau Lestari",
      regionId: "reg-arjuno",
      regionName: "Lereng Gunung Arjuno",
      lat: "-7.7520",
      lng: "112.5940",
      plantedAt: "2026-02-05",
      caretaker: "Kelompok Tani Arjuno Makmur",
      status: "Sehat",
      photoSrc: SAMPLE_PHOTO,
      co2KgPerYear: 28,
      heightCm: 95,
      donationId: "don-003",
    },
    {
      id: "ND-2027-007",
      species: "Trembesi",
      latin: "Samanea saman",
      donor: "Yayasan Bumi",
      regionId: "reg-dampit",
      regionName: "Wilayah Dampit",
      lat: "-8.2150",
      lng: "112.7500",
      plantedAt: "2026-03-14",
      caretaker: "Poktan Dampit Hijau",
      status: "Mati / Perlu Ganti",
      photoSrc: SAMPLE_PHOTO,
      co2KgPerYear: 0,
      heightCm: 110,
    },
    {
      id: "ND-2027-008",
      species: "Sengon",
      latin: "Albizia chinensis",
      donor: "Doni Wijaya",
      regionId: "reg-pujon",
      regionName: "Kawasan Pujon",
      lat: "-7.8360",
      lng: "112.4670",
      plantedAt: "2026-04-09",
      caretaker: "Poktan Pujon Lestari",
      status: "Butuh Perawatan",
      photoSrc: SAMPLE_PHOTO,
      co2KgPerYear: 22,
      heightCm: 64,
    },
  ];
}

function seedDonations(): Donation[] {
  return [
    {
      id: "don-001",
      donorName: "Rina Kartika",
      phone: "081234567890",
      regionId: "reg-arjuno",
      regionName: "Lereng Gunung Arjuno",
      quantity: 3,
      amount: 450000,
      status: "Menunggu Verifikasi",
      proofImage: PROOF_PHOTO,
      createdAt: "2026-11-28",
      treeIds: [],
    },
    {
      id: "don-002",
      donorName: "Ahmad Fauzi",
      phone: "081298765432",
      regionId: "reg-dampit",
      regionName: "Wilayah Dampit",
      quantity: 2,
      amount: 300000,
      status: "Menunggu Verifikasi",
      proofImage: PROOF_PHOTO,
      createdAt: "2026-11-30",
      treeIds: [],
    },
    {
      id: "don-003",
      donorName: "PT Hijau Lestari",
      phone: "081311112222",
      regionId: "reg-arjuno",
      regionName: "Lereng Gunung Arjuno",
      quantity: 1,
      amount: 150000,
      status: "Lunas",
      proofImage: PROOF_PHOTO,
      createdAt: "2026-10-12",
      treeIds: ["ND-2027-006"],
    },
    {
      id: "don-004",
      donorName: "Komunitas Sepeda Malang",
      phone: "085612345678",
      regionId: "reg-batu",
      regionName: "Kota Batu",
      quantity: 1,
      amount: 150000,
      status: "Lunas",
      proofImage: PROOF_PHOTO,
      createdAt: "2026-09-20",
      treeIds: ["ND-2027-005"],
    },
    {
      id: "don-005",
      donorName: "Dimas Pratama",
      phone: "087788889999",
      regionId: "reg-pujon",
      regionName: "Kawasan Pujon",
      quantity: 1,
      amount: 150000,
      status: "Ditolak",
      proofImage: PROOF_PHOTO,
      createdAt: "2026-11-05",
      treeIds: [],
      note: "Bukti transfer tidak terbaca.",
    },
    {
      id: "don-006",
      donorName: "Yayasan Bumi",
      phone: "081122223333",
      regionId: "reg-dampit",
      regionName: "Wilayah Dampit",
      quantity: 8,
      amount: 1200000,
      status: "Menunggu Verifikasi",
      proofImage: PROOF_PHOTO,
      createdAt: "2026-12-01",
      treeIds: [],
    },
  ];
}

function seedMonitoring(): MonitoringEntry[] {
  return [
    {
      id: "mon-001",
      treeId: "ND-2027-001",
      date: "2026-11-12",
      heightCm: 85,
      condition: "Sehat",
      notes: "Tajuk daun rimbun dan batang kokoh setelah pemupukan kompos tahap kedua.",
      photoSrc: "/images/timeline_bulan_6.jpg",
      recordedBy: "Admin Lapangan",
    },
    {
      id: "mon-002",
      treeId: "ND-2027-001",
      date: "2026-08-12",
      heightCm: 68,
      condition: "Sehat",
      notes: "Tunas baru tumbuh aktif di pucuk batang, gulma sekitar piringan bersih.",
      photoSrc: "/images/timeline_bulan_6.jpg",
      recordedBy: "Petani Arjuno",
    },
    {
      id: "mon-003",
      treeId: "ND-2027-001",
      date: "2026-05-12",
      heightCm: 50,
      condition: "Sehat",
      notes: "Bibit ditanam di Blok 03 dengan ajir bambu dan label QR tahan cuaca.",
      photoSrc: SAMPLE_PHOTO,
      recordedBy: "Admin Lapangan",
    },
    {
      id: "mon-004",
      treeId: "ND-ARJ-0042",
      date: "2026-09-03",
      heightCm: 60,
      condition: "Sehat",
      notes: "Bibit alpukat diberi mulsa organik, pertumbuhan normal.",
      photoSrc: SAMPLE_PHOTO,
      recordedBy: "Petani Arjuno",
    },
    {
      id: "mon-005",
      treeId: "ND-PJN-0074",
      date: "2026-09-10",
      heightCm: 72,
      condition: "Butuh Perawatan",
      notes: "Daun bawah menguning, perlu pengecekan drainase dan pemupukan NPK.",
      photoSrc: "/images/timeline_bulan_6.jpg",
      recordedBy: "Admin Lapangan",
    },
    {
      id: "mon-006",
      treeId: "ND-PJN-0074",
      date: "2026-06-10",
      heightCm: 55,
      condition: "Sehat",
      notes: "Bibit pinus tumbuh tegak, ajir masih terpasang.",
      photoSrc: SAMPLE_PHOTO,
      recordedBy: "Petani Pujon",
    },
    {
      id: "mon-007",
      treeId: "ND-2027-007",
      date: "2026-08-14",
      heightCm: 110,
      condition: "Mati / Perlu Ganti",
      notes: "Batang kering dan daun rontok total. Perlu penggantian bibit.",
      photoSrc: SAMPLE_PHOTO,
      recordedBy: "Admin Lapangan",
    },
    {
      id: "mon-008",
      treeId: "ND-2027-008",
      date: "2026-09-09",
      heightCm: 64,
      condition: "Butuh Perawatan",
      notes: "Serangan ulat daun ringan, perlu penyemprotan organik.",
      photoSrc: "/images/timeline_bulan_6.jpg",
      recordedBy: "Petani Pujon",
    },
    {
      id: "mon-009",
      treeId: "ND-2027-005",
      date: "2026-10-21",
      heightCm: 120,
      condition: "Sehat",
      notes: "Pertumbuhan cepat, tajuk mulai melebar.",
      photoSrc: SAMPLE_PHOTO,
      recordedBy: "Petani Batu",
    },
    {
      id: "mon-010",
      treeId: "ND-2027-006",
      date: "2026-09-05",
      heightCm: 95,
      condition: "Sehat",
      notes: "Batang lurus dan tidak ada hama berarti.",
      photoSrc: SAMPLE_PHOTO,
      recordedBy: "Admin Lapangan",
    },
  ];
}

function seedDatabase(): AdminDatabase {
  return {
    trees: seedTrees(),
    donations: seedDonations(),
    monitoring: seedMonitoring(),
    regions: seedRegions(),
    settings: { officerPin: "2468" },
  };
}

function readDb(): AdminDatabase {
  if (typeof window === "undefined") return seedDatabase();
  try {
    const raw = window.localStorage.getItem(DB_KEY);
    if (!raw) {
      const seed = seedDatabase();
      window.localStorage.setItem(DB_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw) as AdminDatabase;
    if (!parsed.trees || !parsed.donations || !parsed.regions) return seedDatabase();
    return parsed;
  } catch {
    return seedDatabase();
  }
}

function writeDb(db: AdminDatabase): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function nextTreeId(db: AdminDatabase): string {
  let max = 0;
  for (const tree of db.trees) {
    const match = tree.id.match(/(\d+)$/);
    if (match) max = Math.max(max, Number.parseInt(match[1], 10));
  }
  return `ND-2027-${String(max + 1).padStart(3, "0")}`;
}

function splitCoordinates(region?: Region): { lat: string; lng: string } {
  if (!region) return { lat: "-7.7533", lng: "112.5967" };
  const [lat, lng] = region.coordinates.split(",").map((v) => v.trim());
  return { lat: lat || "-7.7533", lng: lng || "112.5967" };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateLabel(iso: string): string {
  const date = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function normalizeWaPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.replace(/^0/, "62");
}

export function buildWaLink(phone: string, message: string): string {
  return `https://wa.me/${normalizeWaPhone(phone)}?text=${encodeURIComponent(message)}`;
}

export const adminService = {
  async getTrees(): Promise<Tree[]> {
    return readDb().trees;
  },

  async getTree(id: string): Promise<Tree | null> {
    return readDb().trees.find((tree) => tree.id === id) ?? null;
  },

  async getPublicTree(id: string): Promise<TreeWithProgress | null> {
    const db = readDb();
    const tree = db.trees.find((item) => item.id.toLowerCase() === id.toLowerCase());
    if (!tree) return null;
    const progress = db.monitoring
      .filter((entry) => entry.treeId === tree.id)
      .sort((a, b) => b.date.localeCompare(a.date));
    return { ...tree, progress };
  },

  async generateTreeId(): Promise<string> {
    return nextTreeId(readDb());
  },

  async createTree(input: NewTreeInput): Promise<Tree> {
    const db = readDb();
    const id = input.id.trim().toUpperCase();
    if (!id) throw new Error("ID pohon wajib diisi.");
    if (db.trees.some((tree) => tree.id === id)) {
      throw new Error(`ID pohon ${id} sudah terdaftar.`);
    }
    const region = db.regions.find((item) => item.id === input.regionId);
    if (!region) throw new Error("Wilayah tanam tidak ditemukan.");

    const tree: Tree = {
      id,
      species: input.species.trim(),
      latin: input.latin.trim(),
      donor: input.donor.trim(),
      regionId: region.id,
      regionName: region.name,
      lat: input.lat.trim(),
      lng: input.lng.trim(),
      plantedAt: input.plantedAt || todayIso(),
      caretaker: region.farmerGroup,
      status: "Sehat",
      photoSrc: input.photoSrc || SAMPLE_PHOTO,
      co2KgPerYear: 15,
      heightCm: 50,
      donationId: input.donationId,
    };

    db.trees = [tree, ...db.trees];
    db.monitoring = [
      {
        id: `mon-${Date.now()}`,
        treeId: tree.id,
        date: tree.plantedAt,
        heightCm: 50,
        condition: "Sehat",
        notes: "Bibit ditanam dan didaftarkan melalui panel admin Nafas Digital.",
        photoSrc: tree.photoSrc,
        recordedBy: "Admin Lapangan",
      },
      ...db.monitoring,
    ];
    writeDb(db);
    return tree;
  },

  async updateTreeStatus(id: string, status: TreeStatus): Promise<Tree> {
    const db = readDb();
    const tree = db.trees.find((item) => item.id === id);
    if (!tree) throw new Error("Pohon tidak ditemukan.");
    tree.status = status;
    writeDb(db);
    return tree;
  },

  async getDonations(): Promise<Donation[]> {
    return readDb().donations;
  },

  async approveDonation(id: string): Promise<Tree[]> {
    const db = readDb();
    const donation = db.donations.find((item) => item.id === id);
    if (!donation) throw new Error("Donasi tidak ditemukan.");
    if (donation.status === "Lunas") {
      return db.trees.filter((tree) => donation.treeIds.includes(tree.id));
    }

    const region = db.regions.find((item) => item.id === donation.regionId);
    const { lat, lng } = splitCoordinates(region);
    const created: Tree[] = [];
    let nextNumber = Number.parseInt(nextTreeId(db).slice(-3), 10);

    for (let index = 0; index < donation.quantity; index += 1) {
      const tree: Tree = {
        id: `ND-2027-${String(nextNumber).padStart(3, "0")}`,
        species: "Menunggu Penanaman",
        latin: "-",
        donor: donation.donorName,
        regionId: donation.regionId,
        regionName: donation.regionName,
        lat,
        lng,
        plantedAt: todayIso(),
        caretaker: region?.farmerGroup ?? "Tim Lapangan",
        status: "Menunggu Penanaman",
        photoSrc: SAMPLE_PHOTO,
        co2KgPerYear: 15,
        heightCm: 0,
        donationId: donation.id,
      };
      created.push(tree);
      nextNumber += 1;
    }

    donation.status = "Lunas";
    donation.treeIds = created.map((tree) => tree.id);
    db.trees = [...created, ...db.trees];
    writeDb(db);
    return created;
  },

  async createDonation(input: {
    donorName: string;
    phone: string;
    regionId: string;
    quantity: number;
    proofImage?: string;
    note?: string;
  }): Promise<Donation> {
    const db = readDb();
    const region = db.regions.find((item) => item.id === input.regionId) ?? db.regions[0];
    const quantity = Math.max(1, Math.floor(input.quantity || 1));
    const donation: Donation = {
      id: `don-${Date.now()}`,
      donorName: input.donorName.trim(),
      phone: input.phone.trim(),
      regionId: region?.id ?? input.regionId,
      regionName: region?.name ?? "Lereng Gunung Arjuno",
      quantity,
      amount: quantity * 150000,
      status: "Menunggu Verifikasi",
      proofImage: input.proofImage || PROOF_PHOTO,
      createdAt: todayIso(),
      treeIds: [],
      note: input.note?.trim() || undefined,
    };
    db.donations = [donation, ...db.donations];
    writeDb(db);
    return donation;
  },

  async rejectDonation(id: string): Promise<Donation> {
    const db = readDb();
    const donation = db.donations.find((item) => item.id === id);
    if (!donation) throw new Error("Donasi tidak ditemukan.");
    donation.status = "Ditolak";
    donation.treeIds = [];
    writeDb(db);
    return donation;
  },

  async getMonitoring(): Promise<MonitoringEntry[]> {
    return readDb().monitoring.sort((a, b) => b.date.localeCompare(a.date));
  },

  async addMonitoring(input: NewMonitoringInput): Promise<MonitoringEntry> {
    const db = readDb();
    const tree = db.trees.find((item) => item.id === input.treeId);
    if (!tree) throw new Error("Pohon tidak ditemukan.");
    if (!Number.isFinite(input.heightCm) || input.heightCm <= 0) {
      throw new Error("Tinggi pohon harus lebih dari 0 cm.");
    }

    const entry: MonitoringEntry = {
      id: `mon-${Date.now()}`,
      treeId: tree.id,
      date: todayIso(),
      heightCm: input.heightCm,
      condition: input.condition,
      notes: input.notes.trim() || "Tanpa catatan lapangan.",
      photoSrc: input.photoSrc || SAMPLE_PHOTO,
      recordedBy: "Admin Lapangan",
    };

    tree.heightCm = entry.heightCm;
    tree.status = entry.condition;
    db.monitoring = [entry, ...db.monitoring];
    writeDb(db);
    return entry;
  },

  async deleteMonitoring(id: string): Promise<void> {
    const db = readDb();
    const entry = db.monitoring.find((item) => item.id === id);
    if (!entry) return;
    db.monitoring = db.monitoring.filter((item) => item.id !== id);

    const tree = db.trees.find((item) => item.id === entry.treeId);
    if (tree) {
      const latest = db.monitoring
        .filter((item) => item.treeId === entry.treeId)
        .sort((a, b) => b.date.localeCompare(a.date))[0];
      if (latest) {
        tree.heightCm = latest.heightCm;
        tree.status = latest.condition;
      }
    }
    writeDb(db);
  },

  async getRegions(): Promise<Region[]> {
    return readDb().regions;
  },

  async upsertRegion(input: RegionInput): Promise<Region> {
    const db = readDb();
    if (input.id) {
      const existing = db.regions.find((item) => item.id === input.id);
      if (!existing) throw new Error("Wilayah tidak ditemukan.");
      existing.name = input.name.trim();
      existing.regency = input.regency.trim();
      existing.coordinates = input.coordinates.trim();
      existing.farmerGroup = input.farmerGroup.trim();
      writeDb(db);
      return existing;
    }

    const region: Region = {
      id: `reg-${Date.now()}`,
      name: input.name.trim(),
      regency: input.regency.trim(),
      coordinates: input.coordinates.trim(),
      farmerGroup: input.farmerGroup.trim(),
    };
    db.regions = [...db.regions, region];
    writeDb(db);
    return region;
  },

  async getSettings(): Promise<AdminSettings> {
    return readDb().settings;
  },

  async updateOfficerPin(pin: string): Promise<AdminSettings> {
    const db = readDb();
    const clean = pin.trim();
    if (!/^\d{4,8}$/.test(clean)) {
      throw new Error("PIN harus 4–8 digit angka.");
    }
    db.settings.officerPin = clean;
    writeDb(db);
    return db.settings;
  },

  async getOverview(): Promise<DashboardOverview> {
    const db = readDb();
    const totalTrees = db.trees.length;
    const healthy = db.trees.filter((tree) => tree.status === "Sehat").length;
    const pending = db.donations.filter((item) => item.status === "Menunggu Verifikasi");
    const verifiedAmount = db.donations
      .filter((item) => item.status === "Lunas")
      .reduce((sum, item) => sum + item.amount, 0);

    return {
      stats: {
        totalTrees,
        verifiedDonationAmount: verifiedAmount,
        pendingDonations: pending.length,
        healthyPercent: totalTrees ? Math.round((healthy / totalTrees) * 100) : 0,
      },
      pendingDonations: [...pending].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      flaggedTrees: db.trees.filter(
        (tree) => tree.status === "Butuh Perawatan" || tree.status === "Mati / Perlu Ganti",
      ),
    };
  },
};
