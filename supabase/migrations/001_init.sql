-- ============================================
-- Dynamic QR Code Generator — Database Schema
-- ============================================

-- 1. Profiles table
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text not null,
  display_name text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- 2. QR Codes table
create table public.qr_codes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  slug text not null unique,
  destination_url text not null,
  label text,
  is_active boolean not null default true,
  qr_color text not null default '#000000',
  bg_color text not null default '#FFFFFF',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_qr_codes_slug on public.qr_codes(slug);
create index idx_qr_codes_user_id on public.qr_codes(user_id);

alter table public.qr_codes enable row level security;

create policy "Users can read own qr_codes"
  on public.qr_codes for select
  using (auth.uid() = user_id);

create policy "Users can insert own qr_codes"
  on public.qr_codes for insert
  with check (auth.uid() = user_id);

create policy "Users can update own qr_codes"
  on public.qr_codes for update
  using (auth.uid() = user_id);

create policy "Users can delete own qr_codes"
  on public.qr_codes for delete
  using (auth.uid() = user_id);

-- Allow the service role (and anon for the redirect route) to read qr_codes by slug
create policy "Public can read active qr_codes by slug"
  on public.qr_codes for select
  using (is_active = true);

-- 3. Scan Events table
create table public.scan_events (
  id uuid primary key default gen_random_uuid(),
  qr_code_id uuid not null references public.qr_codes(id) on delete cascade,
  scanned_at timestamptz not null default now(),
  ip_address text,
  country text,
  city text,
  device_type text,
  os text,
  browser text,
  user_agent text
);

create index idx_scan_events_qr_code_id on public.scan_events(qr_code_id);
create index idx_scan_events_scanned_at on public.scan_events(scanned_at);

alter table public.scan_events enable row level security;

-- Users can read scan events for their own QR codes
create policy "Users can read own scan_events"
  on public.scan_events for select
  using (
    exists (
      select 1 from public.qr_codes
      where qr_codes.id = scan_events.qr_code_id
        and qr_codes.user_id = auth.uid()
    )
  );

-- Service role inserts scan events (from the redirect endpoint)
-- We use a permissive insert policy for the service role key
create policy "Service role can insert scan_events"
  on public.scan_events for insert
  with check (true);

-- 4. Auto-create profile on signup (trigger)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', null)
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 5. Auto-update updated_at on qr_codes
create or replace function public.update_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger qr_codes_updated_at
  before update on public.qr_codes
  for each row execute function public.update_updated_at();
