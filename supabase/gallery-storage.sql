-- MLES event photo albums & Supabase Storage setup
-- Run in Supabase SQL editor after creating a project.

-- Storage bucket for event photos
insert into storage.buckets (id, name, public)
values ('event-photos', 'event-photos', true)
on conflict (id) do nothing;

create table if not exists public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  event_date timestamptz not null default now(),
  cover_url text default '',
  event_tag text not null default 'Community gatherings',
  featured boolean not null default false,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.gallery_albums(id) on delete cascade,
  type text not null default 'image' check (type in ('image', 'video')),
  url text not null,
  caption text default '',
  featured boolean not null default false,
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

alter table public.gallery_albums enable row level security;
alter table public.gallery_items enable row level security;

-- Public can read published albums/photos
create policy "Public read published albums"
  on public.gallery_albums for select
  using (published = true and deleted_at is null);

create policy "Public read photos of published albums"
  on public.gallery_items for select
  using (
    deleted_at is null
    and exists (
      select 1 from public.gallery_albums a
      where a.id = album_id and a.published = true and a.deleted_at is null
    )
  );

-- Admins (authenticated) can manage — refine with role claims in production
create policy "Auth manage albums"
  on public.gallery_albums for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Auth manage photos"
  on public.gallery_items for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Storage policies
create policy "Public read event photos"
  on storage.objects for select
  using (bucket_id = 'event-photos');

create policy "Auth upload event photos"
  on storage.objects for insert
  with check (bucket_id = 'event-photos' and auth.role() = 'authenticated');

create policy "Auth update event photos"
  on storage.objects for update
  using (bucket_id = 'event-photos' and auth.role() = 'authenticated');

create policy "Auth delete event photos"
  on storage.objects for delete
  using (bucket_id = 'event-photos' and auth.role() = 'authenticated');
