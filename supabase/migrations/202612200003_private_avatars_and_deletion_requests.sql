-- Minecraft Modpack Doctor — private profile photos and deletion requests
-- Apply after 202612200001_community_foundation.sql and 202612200002_profile_avatars.sql.

-- Profile photos must not have permanent public URLs. Authenticated owners may
-- create short-lived signed URLs for their own single avatar object.
update storage.buckets
set public = false
where id = 'profile-avatars';

drop policy if exists "Public profile avatar images are readable" on storage.objects;
drop policy if exists "Users read their own profile avatar" on storage.objects;
create policy "Users read their own profile avatar"
on storage.objects for select
to authenticated
using (
  bucket_id = 'profile-avatars'
  and name = (select auth.uid())::text || '/avatar.webp'
);

drop policy if exists "Users delete their own profile avatar" on storage.objects;
create policy "Users delete their own profile avatar"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'profile-avatars'
  and name = (select auth.uid())::text || '/avatar.webp'
);

-- Deletion requests are user-submitted records. The site owner must review
-- and complete the deletion through Supabase Auth; this table does not delete
-- an account automatically.
create table if not exists public.account_deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending'
    check (status in ('pending', 'processing', 'completed', 'rejected')),
  note text not null default '' check (char_length(note) <= 500),
  requested_at timestamptz not null default now(),
  processed_at timestamptz
);

create unique index if not exists account_deletion_one_open_per_user
  on public.account_deletion_requests (user_id)
  where status in ('pending', 'processing');

alter table public.account_deletion_requests enable row level security;
revoke all on public.account_deletion_requests from anon, authenticated;
grant select on public.account_deletion_requests to authenticated;

drop policy if exists "Users view their own deletion requests" on public.account_deletion_requests;
create policy "Users view their own deletion requests"
on public.account_deletion_requests for select
to authenticated
using (user_id = (select auth.uid()));

create or replace function public.request_account_deletion(p_note text default '')
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_request_id uuid;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  insert into public.account_deletion_requests (user_id, note)
  values (v_user_id, pg_catalog.left(pg_catalog.btrim(coalesce(p_note, '')), 500))
  on conflict (user_id) where status in ('pending', 'processing')
  do update set requested_at = public.account_deletion_requests.requested_at
  returning id into v_request_id;

  return v_request_id;
end;
$$;

revoke all on function public.request_account_deletion(text) from public, anon;
grant execute on function public.request_account_deletion(text) to authenticated;
