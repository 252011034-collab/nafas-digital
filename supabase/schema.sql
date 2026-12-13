-- Nafas Digital — skema Supabase
-- Jalankan di Supabase SQL Editor, lalu buat bucket "nafas-digital-media" (public).

create table if not exists public.regions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  regency text not null,
  coordinates text not null,
  farmer_group text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.trees (
  id text primary key,
  species text not null,
  latin text not null default '',
  donor text not null,
  region_id uuid references public.regions(id) on delete set null,
  region_name text not null default '',
  lat text not null default '',
  lng text not null default '',
  planted_at date not null default current_date,
  caretaker text not null default '',
  status text not null default 'Sehat',
  photo_src text not null default '',
  co2_kg_per_year numeric not null default 15,
  height_cm numeric not null default 0,
  donation_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.tree_updates (
  id uuid primary key default gen_random_uuid(),
  tree_id text not null references public.trees(id) on delete cascade,
  date timestamptz not null default now(),
  height_cm numeric not null,
  condition text not null default 'Sehat',
  notes text not null default '',
  photo_src text not null default '',
  recorded_by text not null default 'Admin Lapangan'
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  donor_name text not null,
  phone text not null,
  region_id uuid references public.regions(id) on delete set null,
  region_name text not null default '',
  quantity int not null default 1,
  amount numeric not null default 0,
  status text not null default 'Menunggu Verifikasi',
  proof_image text not null default '',
  tree_ids text[] not null default '{}',
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  id text primary key default 'default',
  officer_pin text not null default '2468'
);

alter table public.regions enable row level security;
alter table public.trees enable row level security;
alter table public.tree_updates enable row level security;
alter table public.donations enable row level security;
alter table public.settings enable row level security;

-- Baca publik (landing page & KTP Pohon)
create policy "public read regions" on public.regions for select using (true);
create policy "public read trees" on public.trees for select using (true);
create policy "public read tree_updates" on public.tree_updates for select using (true);
create policy "public read settings" on public.settings for select using (true);

-- Tulis hanya untuk admin terautentikasi
create policy "admin write regions" on public.regions for all to authenticated using (true) with check (true);
create policy "admin write trees" on public.trees for all to authenticated using (true) with check (true);
create policy "admin write tree_updates" on public.tree_updates for all to authenticated using (true) with check (true);
create policy "admin write donations" on public.donations for all to authenticated using (true) with check (true);
create policy "admin write settings" on public.settings for all to authenticated using (true) with check (true);

-- Donasi publik boleh membuat baris baru (status menunggu verifikasi)
create policy "public create donations" on public.donations for insert to anon with check (status = 'Menunggu Verifikasi');

-- Laporan lapangan publik via PIN (insert tree_updates)
create policy "public create tree_updates" on public.tree_updates for insert to anon with check (true);

-- Status & tinggi pohon mengikuti laporan terbaru (tanpa memberi akses update penuh ke publik)
create or replace function public.sync_tree_from_update()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.trees
     set height_cm = new.height_cm,
         status = new.condition
   where id = new.tree_id;
  return new;
end;
$$;

drop trigger if exists tree_updates_sync on public.tree_updates;
create trigger tree_updates_sync
after insert on public.tree_updates
for each row execute function public.sync_tree_from_update();

-- Storage bucket
insert into storage.buckets (id, name, public)
values ('nafas-digital-media', 'nafas-digital-media', true)
on conflict (id) do nothing;

create policy "public read media" on storage.objects for select using (bucket_id = 'nafas-digital-media');
create policy "anyone upload media" on storage.objects for insert with check (bucket_id = 'nafas-digital-media');
