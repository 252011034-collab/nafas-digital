import { supabase, MEDIA_BUCKET } from "@/lib/supabase";
import type {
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

const TREE_COLUMNS = "id,species,latin,donor,region_id,region_name,lat,lng,planted_at,caretaker,status,photo_src,co2_kg_per_year,height_cm,donation_id";
const REGION_COLUMNS = "id,name,regency,coordinates,farmer_group";
const DONATION_COLUMNS = "id,donor_name,phone,region_id,region_name,quantity,amount,status,proof_image,created_at,tree_ids,note";
const UPDATE_COLUMNS = "id,tree_id,date,height_cm,condition,notes,photo_src,recorded_by";

function fail(message: string): never {
  throw new Error(message);
}

function errorMessage(error: { message?: string } | null, fallback: string): string {
  return error?.message || fallback;
}

function mapRegion(row: Record<string, unknown>): Region {
  return {
    id: String(row.id), name: String(row.name || ""), regency: String(row.regency || ""),
    coordinates: String(row.coordinates || ""), farmerGroup: String(row.farmer_group || ""),
  };
}

function mapTree(row: Record<string, unknown>): Tree {
  return {
    id: String(row.id), species: String(row.species || ""), latin: String(row.latin || ""),
    donor: String(row.donor || ""), regionId: String(row.region_id || ""), regionName: String(row.region_name || ""),
    lat: String(row.lat || ""), lng: String(row.lng || ""), plantedAt: String(row.planted_at || ""),
    caretaker: String(row.caretaker || ""), status: row.status as TreeStatus, photoSrc: String(row.photo_src || ""),
    co2KgPerYear: Number(row.co2_kg_per_year || 0), heightCm: Number(row.height_cm || 0),
    donationId: row.donation_id ? String(row.donation_id) : undefined,
  };
}

function mapDonation(row: Record<string, unknown>): Donation {
  return {
    id: String(row.id), donorName: String(row.donor_name || ""), phone: String(row.phone || ""),
    regionId: String(row.region_id || ""), regionName: String(row.region_name || ""), quantity: Number(row.quantity || 0),
    amount: Number(row.amount || 0), status: row.status as Donation["status"], proofImage: String(row.proof_image || ""),
    createdAt: String(row.created_at || ""), treeIds: Array.isArray(row.tree_ids) ? row.tree_ids.map(String) : [],
    note: row.note ? String(row.note) : undefined,
  };
}

function mapUpdate(row: Record<string, unknown>): MonitoringEntry {
  return {
    id: String(row.id), treeId: String(row.tree_id), date: String(row.date || ""), heightCm: Number(row.height_cm || 0),
    condition: row.condition as MonitoringEntry["condition"], notes: String(row.notes || ""),
    photoSrc: String(row.photo_src || ""), recordedBy: String(row.recorded_by || ""),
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

function parseCoordinates(value: string): { lat: string; lng: string } {
  const [lat = "", lng = ""] = value.split(",").map((item) => item.trim());
  return { lat, lng };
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
  async getTrees(): Promise<Tree[]> {
    const { data, error } = await supabase.from("trees").select(TREE_COLUMNS).order("planted_at", { ascending: false });
    if (error) fail(errorMessage(error, "Gagal memuat data pohon."));
    return (data || []).map(mapTree);
  },
  async getTree(id: string): Promise<Tree | null> {
    const { data, error } = await supabase.from("trees").select(TREE_COLUMNS).eq("id", id).maybeSingle();
    if (error) fail(errorMessage(error, "Gagal memuat pohon."));
    return data ? mapTree(data) : null;
  },
  async getPublicTree(id: string): Promise<TreeWithProgress | null> {
    const tree = await this.getTree(id);
    if (!tree) return null;
    const { data, error } = await supabase.from("tree_updates").select(UPDATE_COLUMNS).eq("tree_id", tree.id).order("date", { ascending: false });
    if (error) fail(errorMessage(error, "Gagal memuat riwayat pertumbuhan."));
    return { ...tree, progress: (data || []).map(mapUpdate) };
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
  async createTree(input: NewTreeInput): Promise<Tree> {
    const id = input.id.trim().toUpperCase();
    if (!id || !input.species.trim() || !input.latin.trim() || !input.donor.trim()) fail("Identitas pohon wajib diisi.");
    const region = await this.getRegions().then((items) => items.find((item) => item.id === input.regionId));
    if (!region) fail("Wilayah tanam tidak ditemukan.");
    const photoSrc = await uploadMedia(input.photoSrc, `trees/${id}`);
    const row = {
      id, species: input.species.trim(), latin: input.latin.trim(), donor: input.donor.trim(), region_id: region.id,
      region_name: region.name, lat: input.lat.trim(), lng: input.lng.trim(), planted_at: input.plantedAt,
      caretaker: region.farmerGroup, status: "Sehat", photo_src: photoSrc, co2_kg_per_year: 15, height_cm: 0,
      donation_id: input.donationId || null,
    };
    const { data, error } = await supabase.from("trees").insert(row).select(TREE_COLUMNS).single();
    if (error) fail(errorMessage(error, "Gagal menyimpan pohon."));
    return mapTree(data);
  },
  async updateTreeStatus(id: string, status: TreeStatus): Promise<Tree> {
    const { data, error } = await supabase.from("trees").update({ status }).eq("id", id).select(TREE_COLUMNS).single();
    if (error) fail(errorMessage(error, "Gagal memperbarui status pohon."));
    return mapTree(data);
  },
  async getDonations(): Promise<Donation[]> {
    const { data, error } = await supabase.from("donations").select(DONATION_COLUMNS).order("created_at", { ascending: false });
    if (error) fail(errorMessage(error, "Gagal memuat data donasi."));
    return (data || []).map(mapDonation);
  },
  async approveDonation(id: string): Promise<Tree[]> {
    const donation = (await this.getDonations()).find((item) => item.id === id);
    if (!donation) fail("Donasi tidak ditemukan.");
    if (donation.status === "Lunas") return Promise.all(donation.treeIds.map((treeId) => this.getTree(treeId))).then((items) => items.filter((item): item is Tree => Boolean(item)));
    const region = (await this.getRegions()).find((item) => item.id === donation.regionId);
    if (!region) fail("Wilayah donasi tidak ditemukan.");
    const { lat, lng } = parseCoordinates(region.coordinates);
    const created: Tree[] = [];
    for (let index = 0; index < donation.quantity; index += 1) {
      const tree = await this.createTree({ id: await this.generateTreeId(), species: "Menunggu Penanaman", latin: "-", donor: donation.donorName, regionId: region.id, lat, lng, plantedAt: new Date().toISOString().slice(0, 10), photoSrc: "", donationId: donation.id });
      await this.updateTreeStatus(tree.id, "Menunggu Penanaman");
      created.push({ ...tree, status: "Menunggu Penanaman" });
    }
    const { error } = await supabase.from("donations").update({ status: "Lunas", tree_ids: created.map((tree) => tree.id) }).eq("id", id);
    if (error) fail(errorMessage(error, "Gagal menyetujui donasi."));
    return created;
  },
  async createDonation(input: { donorName: string; phone: string; regionId: string; quantity: number; proofImage?: string; note?: string }): Promise<void> {
    const region = (await this.getRegions()).find((item) => item.id === input.regionId);
    if (!region) fail("Pilih wilayah penanaman terlebih dahulu.");
    const proofImage = await uploadMedia(input.proofImage, "donations");
    const row = {
      donor_name: input.donorName.trim(), phone: input.phone.trim(), region_id: region.id, region_name: region.name,
      quantity: Math.max(1, Math.floor(input.quantity || 1)), amount: Math.max(1, Math.floor(input.quantity || 1)) * 150000,
      status: "Menunggu Verifikasi", proof_image: proofImage, created_at: new Date().toISOString(), tree_ids: [], note: input.note?.trim() || null,
    };
    const { error } = await supabase.from("donations").insert(row);
    if (error) fail(errorMessage(error, "Gagal menyimpan donasi."));
  },
  async rejectDonation(id: string): Promise<Donation> {
    const { data, error } = await supabase.from("donations").update({ status: "Ditolak", tree_ids: [] }).eq("id", id).select(DONATION_COLUMNS).single();
    if (error) fail(errorMessage(error, "Gagal menolak donasi."));
    return mapDonation(data);
  },
  async getMonitoring(): Promise<MonitoringEntry[]> {
    const { data, error } = await supabase.from("tree_updates").select(UPDATE_COLUMNS).order("date", { ascending: false });
    if (error) fail(errorMessage(error, "Gagal memuat laporan monitoring."));
    return (data || []).map(mapUpdate);
  },
  async addMonitoring(input: NewMonitoringInput): Promise<MonitoringEntry> {
    const tree = await this.getTree(input.treeId);
    if (!tree) fail("Pohon tidak ditemukan.");
    if (!Number.isFinite(input.heightCm) || input.heightCm <= 0) fail("Tinggi pohon harus lebih dari 0 cm.");
    const photoSrc = await uploadMedia(input.photoSrc, `updates/${tree.id}`);
    const row = { tree_id: tree.id, date: new Date().toISOString(), height_cm: input.heightCm, condition: input.condition, notes: input.notes.trim() || "Tanpa catatan lapangan.", photo_src: photoSrc, recorded_by: "Admin Lapangan" };
    const { data, error } = await supabase.from("tree_updates").insert(row).select(UPDATE_COLUMNS).single();
    if (error) fail(errorMessage(error, "Gagal menyimpan laporan monitoring."));
    return mapUpdate(data);
  },
  async deleteMonitoring(id: string): Promise<void> {
    const { error } = await supabase.from("tree_updates").delete().eq("id", id);
    if (error) fail(errorMessage(error, "Gagal menghapus laporan monitoring."));
  },
  async getRegions(): Promise<Region[]> {
    const { data, error } = await supabase.from("regions").select(REGION_COLUMNS).order("name");
    if (error) fail(errorMessage(error, "Gagal memuat wilayah."));
    return (data || []).map(mapRegion);
  },
  async upsertRegion(input: RegionInput): Promise<Region> {
    const row = { name: input.name.trim(), regency: input.regency.trim(), coordinates: input.coordinates.trim(), farmer_group: input.farmerGroup.trim() };
    const query = input.id ? supabase.from("regions").update(row).eq("id", input.id) : supabase.from("regions").insert(row);
    const { data, error } = await query.select(REGION_COLUMNS).single();
    if (error) fail(errorMessage(error, "Gagal menyimpan wilayah."));
    return mapRegion(data);
  },
  async getSettings(): Promise<AdminSettings> {
    const { data, error } = await supabase.from("settings").select("officer_pin").eq("id", "default").maybeSingle();
    if (error) fail(errorMessage(error, "Gagal memuat pengaturan."));
    return { officerPin: String(data?.officer_pin || "") };
  },
  async updateOfficerPin(pin: string): Promise<AdminSettings> {
    if (!/^\d{4,8}$/.test(pin.trim())) fail("PIN harus 4–8 digit angka.");
    const { data, error } = await supabase.from("settings").upsert({ id: "default", officer_pin: pin.trim() }).select("officer_pin").single();
    if (error) fail(errorMessage(error, "Gagal memperbarui PIN."));
    return { officerPin: String(data.officer_pin) };
  },
  async getOverview(): Promise<DashboardOverview> {
    const [trees, donations] = await Promise.all([this.getTrees(), this.getDonations()]);
    const pending = donations.filter((item) => item.status === "Menunggu Verifikasi");
    const healthy = trees.filter((tree) => tree.status === "Sehat").length;
    return {
      stats: { totalTrees: trees.length, verifiedDonationAmount: donations.filter((item) => item.status === "Lunas").reduce((sum, item) => sum + item.amount, 0), pendingDonations: pending.length, healthyPercent: trees.length ? Math.round((healthy / trees.length) * 100) : 0 },
      pendingDonations: pending,
      flaggedTrees: trees.filter((tree) => tree.status === "Butuh Perawatan" || tree.status === "Mati / Perlu Ganti"),
    };
  },
};
