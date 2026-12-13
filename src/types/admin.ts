export type AdminTab = "overview" | "donations" | "trees" | "monitoring" | "regions";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  initials: string;
}

export type DonationStatus = "Menunggu Verifikasi" | "Lunas" | "Ditolak";

/** Kolom persis tabel public.donations. */
export interface Donation {
  id: string;
  donor_name: string;
  whatsapp: string;
  region_id: string;
  tree_count: number;
  amount: number;
  proof_url: string;
  status: DonationStatus;
  assigned_tree_id: string | null;
  created_at: string;
}

export type TreeStatus =
  | "Sehat"
  | "Butuh Perawatan"
  | "Mati / Perlu Ganti"
  | "Menunggu Penanaman";

export type Condition = "Sehat" | "Butuh Perawatan" | "Mati / Perlu Ganti";

/** Kolom persis tabel public.trees. */
export interface Tree {
  id: string;
  species_name: string;
  scientific_name: string;
  donor_name: string;
  region_id: string;
  latitude: string;
  longitude: string;
  status: TreeStatus;
  planted_date: string;
  initial_photo_url: string;
  created_at: string;
}

/** Kolom persis tabel public.tree_updates. */
export interface TreeUpdate {
  id: string;
  tree_id: string;
  height_cm: number;
  condition: Condition;
  notes: string;
  photo_url: string;
  created_at: string;
}

/** Kolom persis tabel public.regions. */
export interface Region {
  id: string;
  name: string;
  regency: string;
  caretaker: string;
  latitude: string;
  longitude: string;
  image_url: string;
  created_at: string;
}

/** View model: data DB + nama wilayah/penanggung jawab hasil lookup regions. */
export interface TreeView extends Tree {
  regionName: string;
  caretaker: string;
  heightCm: number;
}

export interface DonationView extends Donation {
  regionName: string;
}

export interface TreeWithProgress extends TreeView {
  progress: TreeUpdate[];
}

export interface AdminSettings {
  officerPin: string;
}

export interface DashboardStats {
  totalTrees: number;
  verifiedDonationAmount: number;
  pendingDonations: number;
  healthyPercent: number;
}

export interface DashboardOverview {
  stats: DashboardStats;
  pendingDonations: DonationView[];
  flaggedTrees: TreeView[];
}

export interface NewTreeInput {
  id: string;
  species_name: string;
  scientific_name: string;
  donor_name: string;
  region_id: string;
  latitude: string;
  longitude: string;
  planted_date: string;
  initial_photo_url: string;
}

export interface NewMonitoringInput {
  tree_id: string;
  height_cm: number;
  condition: Condition;
  notes: string;
  photo_url: string;
}

export interface RegionInput {
  id?: string;
  name: string;
  regency: string;
  caretaker: string;
  latitude: string;
  longitude: string;
  image_url: string;
}
