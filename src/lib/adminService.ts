import { supabase, MEDIA_BUCKET } from "@/lib/supabase";
import type {
  DashboardOverview,
  DonationView,
  NewMonitoringInput,
  NewTreeInput,
  Region,
  RegionInput,
  TreeStatus,
  TreeUpdate,
  TreeView,
  TreeWithProgress,
} from "@/types/admin";

// Daftar kolom ini mengikuti skema PostgreSQL yang diberikan, persis.
const TREE_COLUMNS = "id,species_name,scientific_name,donor_name,region_id,latitude,longitude,status,planted_date,initial_photo_url,created_at";
const REGION_COLUMNS = "id,name,regency,caretaker,latitude,longitude,image_url,created_at";
const DONATION_COLUMNS = "id,donor_name,whatsapp,region_id,tree_count,amount,proof_url,status,assigned_tree_id,created_at";
const UPDATE_COLUMNS = "id,tree_id,height_cm,condition,notes,photo_url,created_at";

function fail(message: string): never {
  throw new Error(message);
}

function errorMessage(error: { message?: string } | null, fallback: string): string {
  return error?.message || fallback;
}

function mapRegion(row: Record<string, unknown>): Region {
  return {
    id: String(row.id), name: String(row.name || ""), regency: String(row.regency || ""),
    caretaker: String(row.caretaker || ""), latitude: String(row.latitude || ""),
    longitude: String(row.longitude || ""), image_url: String(row.image_url || ""),
    created_at: String(row.created_at || ""),
  };
}

function mapTree(row: Record<string, unknown>, region: Region | undefined, heightCm: number): TreeView {
  return {
    id: String(row.id), species_name: String(row.species_name || ""), scientific_name: String(row.scientific_name || ""),
    donor_name: String(row.donor_name || ""), region_id: String(row.region_id || ""),
    latitude: String(row.latitude || ""), longitude: String(row.longitude || ""),
    status: row.status as TreeStatus, planted_date: String(row.planted_date || ""),
    initial_photo_url: String(row.initial_photo_url || ""), created_at: String(row.created_at || ""),
    regionName: region?.name || "", caretaker: region?.caretaker || "", heightCm,
  };
}

function mapDonation(row: Record<string, unknown>, region: Region | undefined): DonationView {
  const assigned = row.assigned_tree_id;
  return {
    id: String(row.id), donor_name: String(row.donor_name || ""), whatsapp: String(row.whatsapp || ""),
    region_id: String(row.region_id || ""), tree_count: Number(row.tree_count || 0), amount: Number(row.amount || 0),
    proof_url: String(row.proof_url || ""), status: row.status as DonationView["status"],
    assigned_tree_id: assigned ? String(assigned) : null, created_at: String(row.created_at || ""),
    regionName: region?.name || "",
  };
}

function mapUpdate(row: Record<string, unknown>): TreeUpdate {
  return {
    id: String(row.id), tree_id: String(row.tree_id), height_cm: Number(row.height_cm || 0),
    condition: row.condition as TreeUpdate["condition"], notes: String(row.notes || ""),
    photo_url: String(row.photo_url || ""), created_at: String(row.created_at || ""),
  };
}

async function uploadMedia(dataUrl: string | undefined, prefix: string): Promise<string> {
  if (!dataUrl || !dataUrl.startsWith("data:")) return dataUrl || "";
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) fail("Format foto tidak valid.");
  const bytes = Uint8Array.from(atob(match[2]), (char) => char.charCodeAt(0));
  const path = `${prefix}/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, bytes, {
    contentType: match[1], upsert: false,
  });
  if (error) fail(errorMessage(error, "Gagal mengunggah foto."));
  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
}

export function formatDateLabel(iso: string): string {
  const date = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

export function normalizeWaPhone(phone: string): string {
  return phone.replace(/\D/g, "").replace(/^0/, "62");
}

export function buildWaLink(phone: string, message: string): string {
  return `https://wa.me/${normalizeWaPhone(phone)}?text=${encodeURIComponent(message)}`;
}

export const adminService = {
  async getRegions(): Promise<Region[]> {
    const { data, error } = await supabase.from("regions").select(REGION_COLUMNS).order("name");
    if (error) fail(errorMessage(error, "Gagal memuat wilayah."));
    return (data || []).map(mapRegion);
  },

  async upsertRegion(input: RegionInput): Promise<Region> {
    const row = {
      name: input.name.trim(), regency: input.regency.trim(), caretaker: input.caretaker.trim(),
      latitude: input.latitude.trim(), longitude: input.longitude.trim(), image_url: input.image_url.trim(),
    };
    const query = input.id
      ? supabase.from("regions").update(row).eq("id", input.id)
      : supabase.from("regions").insert(row);
    const { data, error } = await query.select(REGION_COLUMNS).single();
    if (error) fail(errorMessage(error, "Gagal menyimpan wilayah."));
    return mapRegion(data);
  },

  async getTrees(): Promise<TreeView[]> {
    const [treeResult, updateResult, regions] = await Promise.all([
      supabase.from("trees").select(TREE_COLUMNS).order("planted_date", { ascending: false }),
      supabase.from("tree_updates").select("tree_id,height_cm,created_at").order("created_at", { ascending: false }),
      this.getRegions(),
    ]);
    if (treeResult.error) fail(errorMessage(treeResult.error, "Gagal memuat data pohon."));
    if (updateResult.error) fail(errorMessage(updateResult.error, "Gagal memuat tinggi pohon."));
    const latestHeight = new Map<string, number>();
    for (const row of updateResult.data || []) {
      if (!latestHeight.has(String(row.tree_id))) latestHeight.set(String(row.tree_id), Number(row.height_cm || 0));
    }
    return (treeResult.data || []).map((row) =>
      mapTree(row, regions.find((region) => region.id === row.region_id), latestHeight.get(String(row.id)) || 0),
    );
  },

  async getTree(id: string): Promise<TreeView | null> {
    const { data, error } = await supabase.from("trees").select(TREE_COLUMNS).eq("id", id).maybeSingle();
    if (error) fail(errorMessage(error, "Gagal memuat pohon."));
    if (!data) return null;
    const regions = await this.getRegions();
    return mapTree(data, regions.find((region) => region.id === data.region_id), 0);
  },

  async getPublicTree(id: string): Promise<TreeWithProgress | null> {
    const tree = await this.getTree(id);
    if (!tree) return null;
    const { data, error } = await supabase.from("tree_updates").select(UPDATE_COLUMNS).eq("tree_id", tree.id).order("created_at", { ascending: false });
    if (error) fail(errorMessage(error, "Gagal memuat riwayat pertumbuhan."));
    return {
      ...tree,
      heightCm: Number(data?.[0]?.height_cm || 0),
      progress: (data || []).map(mapUpdate),
    };
  },

  async generateTreeId(): Promise<string> {
    const { data, error } = await supabase.from("trees").select("id").ilike("id", "ND-%");
    if (error) fail(errorMessage(error, "Gagal membuat ID pohon."));
    let max = 0;
    for (const row of data || []) {
      const match = String(row.id).match(/(\d+)$/);
      if (match) max = Math.max(max, Number(match[1]));
    }
    return `ND-${new Date().getFullYear()}-${String(max + 1).padStart(3, "0")}`;
  },

  async createTree(input: NewTreeInput): Promise<TreeView> {
    const id = input.id.trim().toUpperCase();
    if (!id || !input.species_name.trim() || !input.scientific_name.trim() || !input.donor_name.trim()) {
      fail("Identitas pohon wajib diisi.");
    }
    const region = (await this.getRegions()).find((item) => item.id === input.region_id);
    if (!region) fail("Wilayah tanam tidak ditemukan.");
    const initial_photo_url = await uploadMedia(input.initial_photo_url, `trees/${id}`);
    const row = {
      id, species_name: input.species_name.trim(), scientific_name: input.scientific_name.trim(),
      donor_name: input.donor_name.trim(), region_id: region.id, latitude: input.latitude.trim(),
      longitude: input.longitude.trim(), status: "Sehat", planted_date: input.planted_date,
      initial_photo_url, created_at: new Date().toISOString(),
    };
    const { data, error } = await supabase.from("trees").insert(row).select(TREE_COLUMNS).single();
    if (error) fail(errorMessage(error, "Gagal menyimpan pohon."));
    return mapTree(data, region, 0);
  },

  async updateTreeStatus(id: string, status: TreeStatus): Promise<TreeView> {
    const { data, error } = await supabase.from("trees").update({ status }).eq("id", id).select(TREE_COLUMNS).single();
    if (error) fail(errorMessage(error, "Gagal memperbarui status pohon."));
    const regions = await this.getRegions();
    return mapTree(data, regions.find((region) => region.id === data.region_id), 0);
  },

  async getDonations(): Promise<DonationView[]> {
    const [donationResult, regions] = await Promise.all([
      supabase.from("donations").select(DONATION_COLUMNS).order("created_at", { ascending: false }),
      this.getRegions(),
    ]);
    if (donationResult.error) fail(errorMessage(donationResult.error, "Gagal memuat data donasi."));
    return (donationResult.data || []).map((row) =>
      mapDonation(row, regions.find((region) => region.id === row.region_id)),
    );
  },

  async approveDonation(id: string): Promise<TreeView[]> {
    const donation = (await this.getDonations()).find((item) => item.id === id);
    if (!donation) fail("Donasi tidak ditemukan.");
    if (donation.status === "Lunas") {
      if (!donation.assigned_tree_id) return [];
      const tree = await this.getTree(donation.assigned_tree_id);
      return tree ? [tree] : [];
    }
    const region = (await this.getRegions()).find((item) => item.id === donation.region_id);
    if (!region) fail("Wilayah donasi tidak ditemukan.");
    const created: TreeView[] = [];
    for (let index = 0; index < donation.tree_count; index += 1) {
      const tree = await this.createTree({
        id: await this.generateTreeId(), species_name: "Menunggu Penanaman", scientific_name: "-",
        donor_name: donation.donor_name, region_id: region.id, latitude: region.latitude,
        longitude: region.longitude, planted_date: new Date().toISOString().slice(0, 10), initial_photo_url: "",
      });
      await this.updateTreeStatus(tree.id, "Menunggu Penanaman");
      created.push({ ...tree, status: "Menunggu Penanaman" });
    }
    const { error } = await supabase.from("donations").update({
      status: "Lunas", assigned_tree_id: created[0]?.id || null,
    }).eq("id", id);
    if (error) fail(errorMessage(error, "Gagal menyetujui donasi."));
    return created;
  },

  async createDonation(input: {
    donor_name: string; whatsapp: string; region_id: string; tree_count: number; proof_url?: string;
  }): Promise<void> {
    const region = (await this.getRegions()).find((item) => item.id === input.region_id);
    if (!region) fail("Pilih wilayah penanaman terlebih dahulu.");
    const proof_url = await uploadMedia(input.proof_url, "donations");
    const tree_count = Math.max(1, Math.floor(input.tree_count || 1));
    const { error } = await supabase.from("donations").insert({
      donor_name: input.donor_name.trim(), whatsapp: input.whatsapp.trim(), region_id: region.id,
      tree_count, amount: tree_count * 150000, proof_url, status: "Menunggu Verifikasi",
      assigned_tree_id: null, created_at: new Date().toISOString(),
    });
    if (error) fail(errorMessage(error, "Gagal menyimpan donasi."));
  },

  async rejectDonation(id: string): Promise<DonationView> {
    const { data, error } = await supabase.from("donations")
      .update({ status: "Ditolak", assigned_tree_id: null })
      .eq("id", id).select(DONATION_COLUMNS).single();
    if (error) fail(errorMessage(error, "Gagal menolak donasi."));
    const regions = await this.getRegions();
    return mapDonation(data, regions.find((region) => region.id === data.region_id));
  },

  async getMonitoring(): Promise<TreeUpdate[]> {
    const { data, error } = await supabase.from("tree_updates").select(UPDATE_COLUMNS).order("created_at", { ascending: false });
    if (error) fail(errorMessage(error, "Gagal memuat laporan monitoring."));
    return (data || []).map(mapUpdate);
  },

  async addMonitoring(input: NewMonitoringInput): Promise<TreeUpdate> {
    const tree = await this.getTree(input.tree_id);
    if (!tree) fail("Pohon tidak ditemukan.");
    if (!Number.isFinite(input.height_cm) || input.height_cm <= 0) fail("Tinggi pohon harus lebih dari 0 cm.");
    const photo_url = await uploadMedia(input.photo_url, `updates/${tree.id}`);
    const { data, error } = await supabase.from("tree_updates").insert({
      tree_id: tree.id, height_cm: input.height_cm, condition: input.condition,
      notes: input.notes.trim() || "Tanpa catatan lapangan.", photo_url, created_at: new Date().toISOString(),
    }).select(UPDATE_COLUMNS).single();
    if (error) fail(errorMessage(error, "Gagal menyimpan laporan monitoring."));
    return mapUpdate(data);
  },

  async deleteMonitoring(id: string): Promise<void> {
    const { error } = await supabase.from("tree_updates").delete().eq("id", id);
    if (error) fail(errorMessage(error, "Gagal menghapus laporan monitoring."));
  },

  async getOverview(): Promise<DashboardOverview> {
    const [trees, donations] = await Promise.all([this.getTrees(), this.getDonations()]);
    const pending = donations.filter((item) => item.status === "Menunggu Verifikasi");
    const healthy = trees.filter((tree) => tree.status === "Sehat").length;
    return {
      stats: {
        totalTrees: trees.length,
        verifiedDonationAmount: donations.filter((item) => item.status === "Lunas").reduce((sum, item) => sum + item.amount, 0),
        pendingDonations: pending.length,
        healthyPercent: trees.length ? Math.round((healthy / trees.length) * 100) : 0,
      },
      pendingDonations: pending,
      flaggedTrees: trees.filter((tree) => tree.status === "Butuh Perawatan" || tree.status === "Mati / Perlu Ganti"),
    };
  },
};
