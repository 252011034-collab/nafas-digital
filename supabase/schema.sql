-- Nafas Digital — skema Supabase (exact columns)
-- Jalankan di Supabase SQL Editor. Bucket: "nafas-digital-media" (public).

create table if not exists public.regions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  regency text not null,
  caretaker text not null,
  latitude text not null,
  longitude text not null,
  image_url text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.trees (
  id text primary key,
  species_name text not null,
  scientific_name text not null default '',
  donor_name text not null,
  region_id uuid references public.regions(id) on delete set null,
  latitude text not null,
  longitude text not null,
  status text not null default 'Sehat',
  planted_date date not null default current_date,
  initial_photo_url text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.tree_updates (
  id uuid primary key default gen_random_uuid(),
  tree_id text not null references public.trees(id) on delete cascade,
  height_cm numeric not null,
  condition text not null default 'Sehat',
  notes text not null default '',
  photo_url text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  donor_name text not null,
  whatsapp text not null,
  region_id uuid references public.regions(id) on delete set null,
  tree_count int not null default 1,
  amount numeric not null default 0,
  proof_url text not null default '',
  status text not null default 'Menunggu Verifikasi',
  assigned_tree_id text references public.trees(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.regions enable row level security;
alter table public.trees enable row level security;
alter table public.tree_updates enable row level security;
alter table public.donations enable row level security;

-- Baca publik (landing page & KTP Pohon)
create policy "public read regions" on public.regions for select using (true);
create policy "public read trees" on public.trees for select using (true);
create policy "public read tree_updates" on public.tree_updates for select using (true);

-- Tulis admin terautentikasi
create policy "admin write regions" on public.regions for all to authenticated using (true) with check (true);
create policy "admin write trees" on public.trees for all to authenticated using (true) with check (true);
create policy "admin write tree_updates" on public.tree_updates for all to authenticated using (true) with check (true);
create policy "admin write donations" on public.donations for all to authenticated using (true) with check (true);

-- Donasi publik: hanya membuat baris baru berstatus menunggu
create policy "public create donations" on public.donations for insert to anon
  with check (status = 'Menunggu Verifikasi' and assigned_tree_id is null);

-- Laporan lapangan publik via PIN
create policy "public create tree_updates" on public.tree_updates for insert to anon with check (true);

-- Status pohon mengikuti laporan terbaru (tanpa memberi akses update penuh ke publik)
create or replace function public.sync_tree_from_update()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.trees set status = new.condition where id = new.tree_id;
  return new;
end;
$$;

drop trigger if exists tree_updates_sync on public.tree_updates;
create trigger tree_updates_sync
after insert on public.tree_updates
for each row execute function public.sync_tree_from_update();

-- Storage
insert into storage.buckets (id, name, public)
values ('nafas-digital-media', 'nafas-digital-media', true)
on conflict (id) do nothing;

create policy "public read media" on storage.objects for select using (bucket_id = 'nafas-digital-media');
create policy "anyone upload media" on storage.objects for insert with check (bucket_id = 'nafas-digital-media');
