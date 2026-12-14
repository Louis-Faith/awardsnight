-- Christ Embassy Awards 2026: safe compatibility migration.
-- Adds any columns required by the website without deleting existing photos or rows.

alter table public.award_photos
  add column if not exists guest_name text,
  add column if not exists photo_url text,
  add column if not exists public_url text,
  add column if not exists caption text default '',
  add column if not exists storage_path text,
  add column if not exists source text not null default 'guest',
  add column if not exists approved boolean default true,
  add column if not exists created_at timestamptz default now();

-- Keep both URL fields compatible with older and newer versions of the website.
update public.award_photos
set public_url = coalesce(public_url, photo_url),
    photo_url = coalesce(photo_url, public_url)
where public_url is null or photo_url is null;

-- Public gallery: only approved rows are visible.
drop policy if exists "Public can view award photos" on public.award_photos;
create policy "Public can view award photos"
on public.award_photos for select to anon, authenticated
using (coalesce(approved, true) = true);

-- Guest submissions are instant, as selected for this event.
drop policy if exists "Guests can submit award photos" on public.award_photos;
create policy "Guests can submit award photos"
on public.award_photos for insert to anon, authenticated
with check (
  char_length(coalesce(guest_name, '')) <= 60
  and char_length(coalesce(caption, '')) <= 120
  and source in ('guest', 'media')
);

-- Authenticated media-team accounts can remove gallery entries.
drop policy if exists "Media team can delete award photos" on public.award_photos;
create policy "Media team can delete award photos"
on public.award_photos for delete to authenticated using (true);

-- Storage access for the public event bucket. The bucket must already exist and be PUBLIC.
drop policy if exists "Public can view award photo files" on storage.objects;
create policy "Public can view award photo files"
on storage.objects for select to anon, authenticated
using (bucket_id = 'award-photos');

drop policy if exists "Guests can upload award photo files" on storage.objects;
create policy "Guests can upload award photo files"
on storage.objects for insert to anon, authenticated
with check (bucket_id = 'award-photos');

drop policy if exists "Media team can delete award photo files" on storage.objects;
create policy "Media team can delete award photo files"
on storage.objects for delete to authenticated
using (bucket_id = 'award-photos');

-- Realtime was already enabled for award_photos in the Supabase dashboard.


-- Ensure the photo table is included in Supabase Realtime.
-- Safe to run repeatedly; it will not add the table twice.
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'award_photos'
  ) then
    alter publication supabase_realtime add table public.award_photos;
  end if;
end $$;
