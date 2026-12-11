-- Sportly multi-club schema
-- Run this file in Supabase SQL Editor using a project owner account.

create extension if not exists pgcrypto;

create table if not exists public.clubs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  logo_url text,
  hero_image_url text,
  primary_color text not null default '#b9f36b',
  accent_color text not null default '#17251f',
  phone text,
  email text,
  address text,
  created_at timestamptz not null default now()
);

create table if not exists public.club_members (
  club_id uuid not null references public.clubs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'editor' check (role in ('owner','admin','editor')),
  created_at timestamptz not null default now(),
  primary key (club_id, user_id)
);

create table if not exists public.sections (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  name text not null,
  slug text not null,
  description text,
  min_age integer not null default 0 check (min_age >= 0),
  max_age integer check (max_age is null or max_age >= min_age),
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (club_id, slug)
);

create table if not exists public.coaches (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  name text not null,
  bio text,
  photo_url text,
  experience_years integer not null default 0 check (experience_years >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  name text not null,
  address text not null,
  phone text,
  created_at timestamptz not null default now()
);

create table if not exists public.trainings (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  section_id uuid not null references public.sections(id) on delete cascade,
  coach_id uuid references public.coaches(id) on delete set null,
  location_id uuid references public.locations(id) on delete set null,
  day_of_week integer not null check (day_of_week between 0 and 6),
  start_time time not null,
  end_time time not null,
  created_at timestamptz not null default now(),
  check (end_time > start_time)
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  section_id uuid references public.sections(id) on delete set null,
  name text not null,
  phone text not null,
  status text not null default 'new' check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);

create index if not exists sections_club_idx on public.sections(club_id);
create index if not exists coaches_club_idx on public.coaches(club_id);
create index if not exists locations_club_idx on public.locations(club_id);
create index if not exists trainings_club_idx on public.trainings(club_id);
create index if not exists leads_club_idx on public.leads(club_id);

create or replace function public.is_club_member(target_club uuid)
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.club_members
    where club_id = target_club and user_id = (select auth.uid())
  );
$$;

create or replace function public.can_manage_club(target_club uuid)
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.club_members
    where club_id = target_club
      and user_id = (select auth.uid())
      and role in ('owner','admin','editor')
  );
$$;

alter table public.clubs enable row level security;
alter table public.club_members enable row level security;
alter table public.sections enable row level security;
alter table public.coaches enable row level security;
alter table public.locations enable row level security;
alter table public.trainings enable row level security;
alter table public.leads enable row level security;

-- Public may read club profile and published content.
create policy "public read clubs" on public.clubs for select using (true);
create policy "members update own clubs" on public.clubs for update
  using (public.is_club_member(id)) with check (public.is_club_member(id));

create policy "members read memberships" on public.club_members for select
  using (user_id = (select auth.uid()) or public.is_club_member(club_id));

create policy "public read active sections" on public.sections for select
  using (is_active = true or public.is_club_member(club_id));
create policy "club members insert sections" on public.sections for insert
  with check (public.can_manage_club(club_id));
create policy "club members update sections" on public.sections for update
  using (public.can_manage_club(club_id)) with check (public.can_manage_club(club_id));
create policy "club members delete sections" on public.sections for delete
  using (public.can_manage_club(club_id));

create policy "public read active coaches" on public.coaches for select
  using (is_active = true or public.is_club_member(club_id));
create policy "club members insert coaches" on public.coaches for insert
  with check (public.can_manage_club(club_id));
create policy "club members update coaches" on public.coaches for update
  using (public.can_manage_club(club_id)) with check (public.can_manage_club(club_id));
create policy "club members delete coaches" on public.coaches for delete
  using (public.can_manage_club(club_id));

create policy "public read locations" on public.locations for select using (true);
create policy "club members insert locations" on public.locations for insert
  with check (public.can_manage_club(club_id));
create policy "club members update locations" on public.locations for update
  using (public.can_manage_club(club_id)) with check (public.can_manage_club(club_id));
create policy "club members delete locations" on public.locations for delete
  using (public.can_manage_club(club_id));

create policy "public read trainings" on public.trainings for select using (true);
create policy "club members insert trainings" on public.trainings for insert
  with check (public.can_manage_club(club_id));
create policy "club members update trainings" on public.trainings for update
  using (public.can_manage_club(club_id)) with check (public.can_manage_club(club_id));
create policy "club members delete trainings" on public.trainings for delete
  using (public.can_manage_club(club_id));

-- Anyone can submit a lead. Only members of the relevant club can read/manage it.
create policy "public submit leads" on public.leads for insert
  with check (
    length(trim(name)) between 2 and 100
    and length(trim(phone)) between 5 and 30
    and exists (select 1 from public.clubs c where c.id = club_id)
  );
create policy "club members read leads" on public.leads for select
  using (public.is_club_member(club_id));
create policy "club members update leads" on public.leads for update
  using (public.can_manage_club(club_id)) with check (public.can_manage_club(club_id));
create policy "club members delete leads" on public.leads for delete
  using (public.can_manage_club(club_id));

-- NOTE: Create the first club and its owner membership using the SQL steps in README.
-- Do not expose the Supabase service_role key in frontend code.
