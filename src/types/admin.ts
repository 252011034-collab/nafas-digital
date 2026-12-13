export type AdminTab = "overview" | "donations" | "trees" | "monitoring";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  initials: string;
}

export type DonationStatus = "Menunggu Verifikasi" | "Lunas" | "Ditolak";

export interface Donation {
  id: string;
  donorName: string;
  phone: string;
  regionId: string;
  regionName: string;
  quantity: number;
  amount: number;
  status: DonationStatus;
  proofImage: string;
  createdAt: string;
  treeIds: string[];
  note?: string;
}

export type TreeStatus =
  | "Sehat"
  | "Butuh Perawatan"
  | "Mati / Perlu Ganti"
  | "Menunggu Penanaman";

export type Condition = "Sehat" | "Butuh Perawatan" | "Mati / Perlu Ganti";

export interface Tree {
  id: string;
  species: string;
  latin: string;
  donor: string;
  regionId: string;
  regionName: string;
  lat: string;
  lng: string;
  plantedAt: string;
  caretaker: string;
  status: TreeStatus;
  photoSrc: string;
  co2KgPerYear: number;
  heightCm: number;
  donationId?: string;
}

export interface MonitoringEntry {
  id: string;
  treeId: string;
  date: string;
  heightCm: number;
  condition: Condition;
  notes: string;
  photoSrc: string;
  recordedBy: string;
}

export interface TreeWithProgress extends Tree {
  progress: MonitoringEntry[];
}

export interface Region {
  id: string;
  name: string;
  regency: string;
  coordinates: string;
  farmerGroup: string;
}

export interface AdminSettings {
  officerPin: string;
}

export interface AdminDatabase {
  trees: Tree[];
  donations: Donation[];
  monitoring: MonitoringEntry[];
  regions: Region[];
  settings: AdminSettings;
}

export interface DashboardStats {
  totalTrees: number;
  verifiedDonationAmount: number;
  pendingDonations: number;
  healthyPercent: number;
}

export interface DashboardOverview {
  stats: DashboardStats;
  pendingDonations: Donation[];
  flaggedTrees: Tree[];
}

export interface NewTreeInput {
  id: string;
  species: string;
  latin: string;
  donor: string;
  regionId: string;
  lat: string;
  lng: string;
  plantedAt: string;
  photoSrc: string;
  donationId?: string;
}

export interface NewMonitoringInput {
  treeId: string;
  heightCm: number;
  condition: Condition;
  notes: string;
  photoSrc: string;
}

export interface RegionInput {
  id?: string;
  name: string;
  regency: string;
  coordinates: string;
  farmerGroup: string;
}
