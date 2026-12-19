-- Minecraft Modpack Doctor — community foundation
-- Apply once in Supabase SQL Editor. See docs/SUPABASE_SETUP.md first.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- Profiles contain public display information only. Authentication credentials
-- remain in Supabase Auth and are never copied into this table.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null check (
    username = lower(username)
    and username ~ '^[a-z0-9_]{3,20}$'
  ),
  display_name text not null default 'New player'
    check (char_length(display_name) between 1 and 32),
  bio text not null default ''
    check (char_length(bio) <= 240),
  avatar_key text
    check (avatar_key is null or avatar_key ~ '^avatar_[0-9]{2}$'),
  profile_visibility text not null default 'public'
    check (profile_visibility in ('public', 'private')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists profiles_username_lower_unique
  on public.profiles (lower(username));

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();
revoke all on function public.set_updated_at() from public, anon, authenticated;

-- Supabase Auth creates a minimal public profile for every new account.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  generated_username text;
begin
  generated_username :=
    'player_' || pg_catalog.substr(
      pg_catalog.replace(new.id::text, '-', ''), 1, 8
    );

  insert into public.profiles (id, username, display_name)
  values (new.id, generated_username, 'New player')
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();
revoke all on function public.handle_new_user() from public, anon, authenticated;

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant update (username, display_name, bio, avatar_key, profile_visibility)
  on public.profiles to authenticated;

drop policy if exists "Public profiles or own profile" on public.profiles;
create policy "Public profiles or own profile"
on public.profiles for select
to anon, authenticated
using (
  profile_visibility = 'public'
  or id = (select auth.uid())
);

drop policy if exists "Users update their own profile" on public.profiles;
create policy "Users update their own profile"
on public.profiles for update
to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

-- Project listings. Only approved projects are public; owners can see drafts.
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  slug text not null check (
    char_length(slug) between 3 and 80
    and slug ~ '^[a-z0-9]+([a-z0-9-]*[a-z0-9])?$'
  ),
  title text not null check (char_length(title) between 3 and 90),
  summary text not null check (char_length(summary) between 10 and 300),
  description text not null default '' check (char_length(description) <= 12000),
  project_type text not null check (
    project_type in ('mod', 'modpack', 'resource_pack', 'shader',
                     'datapack', 'skin', 'world', 'other')
  ),
  loader text check (
    loader is null or loader in ('fabric', 'forge', 'neoforge', 'quilt',
                                 'vanilla', 'bedrock', 'other')
  ),
  game_version text check (game_version is null or char_length(game_version) <= 32),
  source_url text check (
    source_url is null or source_url ~ '^https://[^[:space:]]+$'
  ),
  price_dc integer not null default 0 check (price_dc between 0 and 50000),
  review_status text not null default 'draft'
    check (review_status in ('draft', 'pending', 'approved', 'rejected', 'removed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  unique (owner_id, slug)
);

create index if not exists projects_public_listing_idx
  on public.projects (created_at desc)
  where review_status = 'approved';
create index if not exists projects_owner_idx
  on public.projects (owner_id, updated_at desc);

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

alter table public.projects enable row level security;
revoke all on public.projects from anon, authenticated;
grant select on public.projects to anon, authenticated;
grant insert (owner_id, slug, title, summary, description, project_type,
              loader, game_version, source_url, price_dc)
  on public.projects to authenticated;
grant update (slug, title, summary, description, project_type,
              loader, game_version, source_url)
  on public.projects to authenticated;
grant delete on public.projects to authenticated;

drop policy if exists "Approved projects are public; owners see all their projects" on public.projects;
create policy "Approved projects are public; owners see all their projects"
on public.projects for select
to anon, authenticated
using (
  review_status = 'approved'
  or owner_id = (select auth.uid())
);

drop policy if exists "Users create their own drafts" on public.projects;
create policy "Users create their own drafts"
on public.projects for insert
to authenticated
with check (
  owner_id = (select auth.uid())
  and review_status = 'draft'
);

drop policy if exists "Users edit their own unapproved projects" on public.projects;
create policy "Users edit their own unapproved projects"
on public.projects for update
to authenticated
using (
  owner_id = (select auth.uid())
  and review_status in ('draft', 'rejected')
)
with check (
  owner_id = (select auth.uid())
  and review_status in ('draft', 'rejected')
);

drop policy if exists "Users delete their own drafts" on public.projects;
create policy "Users delete their own drafts"
on public.projects for delete
to authenticated
using (
  owner_id = (select auth.uid())
  and review_status in ('draft', 'rejected')
);

-- Submission is a controlled state transition. Clients cannot set review_status.
create or replace function public.submit_project_for_review(p_project_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  update public.projects
     set review_status = 'pending'
   where id = p_project_id
     and owner_id = v_user_id
     and review_status in ('draft', 'rejected');

  if not found then
    raise exception 'Project not found or cannot be submitted';
  end if;
end;
$$;
revoke all on function public.submit_project_for_review(uuid) from public, anon;
grant execute on function public.submit_project_for_review(uuid) to authenticated;

-- Project versions and moderation audit records are created now but remain
-- server/admin-only until the upload and moderation workflows are ready.
create table if not exists public.project_versions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  version_label text not null check (char_length(version_label) between 1 and 64),
  asset_key text not null check (char_length(asset_key) between 1 and 500),
  changelog text not null default '' check (char_length(changelog) <= 4000),
  review_status text not null default 'pending'
    check (review_status in ('pending', 'approved', 'rejected', 'removed')),
  created_at timestamptz not null default now(),
  approved_at timestamptz,
  unique (project_id, version_label)
);
alter table public.project_versions enable row level security;
revoke all on public.project_versions from anon, authenticated;

create table if not exists public.moderation_actions (
  id uuid primary key default gen_random_uuid(),
  moderator_id uuid references public.profiles(id) on delete set null,
  target_type text not null
    check (target_type in ('project', 'project_version', 'comment', 'report', 'profile')),
  target_id uuid not null,
  action text not null
    check (action in ('approve', 'reject', 'remove', 'restore', 'warn',
                      'suspend', 'resolve_report', 'dismiss_report')),
  notes text not null default '' check (char_length(notes) <= 2000),
  created_at timestamptz not null default now()
);
create index if not exists moderation_actions_target_idx
  on public.moderation_actions (target_type, target_id, created_at desc);
alter table public.moderation_actions enable row level security;
revoke all on public.moderation_actions from anon, authenticated;

-- Comments start pending and become public only after moderation.
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  parent_id uuid references public.comments(id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  status text not null default 'pending'
    check (status in ('pending', 'visible', 'removed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists comments_project_idx
  on public.comments (project_id, created_at desc);
create index if not exists comments_user_idx
  on public.comments (user_id, created_at desc);
create index if not exists comments_parent_idx
  on public.comments (parent_id, created_at asc)
  where parent_id is not null;

drop trigger if exists comments_set_updated_at on public.comments;
create trigger comments_set_updated_at
before update on public.comments
for each row execute function public.set_updated_at();

alter table public.comments enable row level security;
revoke all on public.comments from anon, authenticated;
grant select on public.comments to anon, authenticated;
grant insert (project_id, user_id, parent_id, body) on public.comments to authenticated;
grant update (body) on public.comments to authenticated;
grant delete on public.comments to authenticated;

drop policy if exists "Visible comments and own pending comments" on public.comments;
create policy "Visible comments and own pending comments"
on public.comments for select
to anon, authenticated
using (
  status = 'visible'
  or user_id = (select auth.uid())
);

drop policy if exists "Users comment on approved projects" on public.comments;
create policy "Users comment on approved projects"
on public.comments for insert
to authenticated
with check (
  user_id = (select auth.uid())
  and status = 'pending'
  and exists (
    select 1 from public.projects p
    where p.id = project_id and p.review_status = 'approved'
  )
  and (
    parent_id is null
    or exists (
      select 1 from public.comments parent
      where parent.id = parent_id
        and parent.project_id = project_id
        and parent.status = 'visible'
    )
  )
);

drop policy if exists "Users edit their own active comments" on public.comments;
create policy "Users edit their own active comments"
on public.comments for update
to authenticated
using (
  user_id = (select auth.uid())
  and status in ('pending', 'visible')
)
with check (
  user_id = (select auth.uid())
  and status in ('pending', 'visible')
);

drop policy if exists "Users delete their own active comments" on public.comments;
create policy "Users delete their own active comments"
on public.comments for delete
to authenticated
using (
  user_id = (select auth.uid())
  and status in ('pending', 'visible')
);

-- A single like/dislike per user and project. Updating changes the reaction.
create table if not exists public.reactions (
  user_id uuid not null references public.profiles(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  reaction text not null check (reaction in ('like', 'dislike')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, project_id)
);
create index if not exists reactions_project_idx on public.reactions (project_id);

drop trigger if exists reactions_set_updated_at on public.reactions;
create trigger reactions_set_updated_at
before update on public.reactions
for each row execute function public.set_updated_at();

alter table public.reactions enable row level security;
revoke all on public.reactions from anon, authenticated;
grant select on public.reactions to anon, authenticated;
grant insert (user_id, project_id, reaction) on public.reactions to authenticated;
grant update (reaction) on public.reactions to authenticated;
grant delete on public.reactions to authenticated;

drop policy if exists "Reactions on public projects are public" on public.reactions;
create policy "Reactions on public projects are public"
on public.reactions for select
to anon, authenticated
using (
  exists (
    select 1 from public.projects p
    where p.id = project_id and p.review_status = 'approved'
  )
);

drop policy if exists "Users react to public projects" on public.reactions;
create policy "Users react to public projects"
on public.reactions for insert
to authenticated
with check (
  user_id = (select auth.uid())
  and exists (
    select 1 from public.projects p
    where p.id = project_id and p.review_status = 'approved'
  )
);

drop policy if exists "Users change their own reactions" on public.reactions;
create policy "Users change their own reactions"
on public.reactions for update
to authenticated
using (user_id = (select auth.uid()))
with check (
  user_id = (select auth.uid())
  and exists (
    select 1 from public.projects p
    where p.id = project_id and p.review_status = 'approved'
  )
);

drop policy if exists "Users remove their own reactions" on public.reactions;
create policy "Users remove their own reactions"
on public.reactions for delete
to authenticated
using (user_id = (select auth.uid()));

-- Favorites are private by default and cannot be read by other users.
create table if not exists public.favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, project_id)
);
alter table public.favorites enable row level security;
revoke all on public.favorites from anon, authenticated;
grant select, insert, delete on public.favorites to authenticated;

drop policy if exists "Users view their own favorites" on public.favorites;
create policy "Users view their own favorites"
on public.favorites for select
to authenticated
using (user_id = (select auth.uid()));

drop policy if exists "Users favorite public projects" on public.favorites;
create policy "Users favorite public projects"
on public.favorites for insert
to authenticated
with check (
  user_id = (select auth.uid())
  and exists (
    select 1 from public.projects p
    where p.id = project_id and p.review_status = 'approved'
  )
);

drop policy if exists "Users remove their own favorites" on public.favorites;
create policy "Users remove their own favorites"
on public.favorites for delete
to authenticated
using (user_id = (select auth.uid()));

-- Reports are private to the reporter; moderation fields are server-controlled.
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  target_type text not null
    check (target_type in ('project', 'comment', 'profile')),
  target_id uuid not null,
  reason text not null
    check (reason in ('spam', 'harassment', 'copyright', 'unsafe', 'other')),
  details text not null default '' check (char_length(details) <= 1000),
  status text not null default 'open'
    check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);
create index if not exists reports_status_idx on public.reports (status, created_at);

alter table public.reports enable row level security;
revoke all on public.reports from anon, authenticated;
grant select, insert on public.reports to authenticated;

drop policy if exists "Users see their own reports" on public.reports;
create policy "Users see their own reports"
on public.reports for select
to authenticated
using (reporter_id = (select auth.uid()));

drop policy if exists "Users create reports for themselves" on public.reports;
create policy "Users create reports for themselves"
on public.reports for insert
to authenticated
with check (
  reporter_id = (select auth.uid())
  and status = 'open'
);

-- Wallet and creator XP are append-only ledgers. Browser clients can read only
-- their own records; they receive no direct insert/update/delete permissions.
create table if not exists public.wallet_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount_delta integer not null check (amount_delta between -50000 and 50000 and amount_delta <> 0),
  reason text not null
    check (reason in ('daily_reward', 'creator_reward', 'project_purchase',
                      'purchase_refund', 'admin_adjustment')),
  reference_id uuid,
  idempotency_key text not null unique,
  created_at timestamptz not null default now()
);
create index if not exists wallet_ledger_user_idx
  on public.wallet_ledger (user_id, created_at desc);

alter table public.wallet_ledger enable row level security;
revoke all on public.wallet_ledger from anon, authenticated;
grant select on public.wallet_ledger to authenticated;

drop policy if exists "Users read their own wallet ledger" on public.wallet_ledger;
create policy "Users read their own wallet ledger"
on public.wallet_ledger for select
to authenticated
using (user_id = (select auth.uid()));

create or replace function public.get_wallet_balance()
returns bigint
language sql
stable
security invoker
set search_path = ''
as $$
  select coalesce(sum(amount_delta), 0)::bigint
  from public.wallet_ledger
  where user_id = (select auth.uid());
$$;
revoke all on function public.get_wallet_balance() from public, anon;
grant execute on function public.get_wallet_balance() to authenticated;

-- Daily reward is enforced in the database: 10 DC once per UTC calendar day.
create table if not exists private.daily_reward_claims (
  user_id uuid not null references auth.users(id) on delete cascade,
  reward_day date not null,
  claimed_at timestamptz not null default now(),
  primary key (user_id, reward_day)
);

create or replace function public.claim_daily_reward()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_day date := (pg_catalog.now() at time zone 'UTC')::date;
  v_rows integer;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  insert into private.daily_reward_claims (user_id, reward_day)
  values (v_user_id, v_day)
  on conflict (user_id, reward_day) do nothing;

  get diagnostics v_rows = row_count;
  if v_rows = 0 then
    return 0;
  end if;

  insert into public.wallet_ledger
    (user_id, amount_delta, reason, idempotency_key)
  values
    (v_user_id, 10, 'daily_reward',
     'daily:' || v_user_id::text || ':' || v_day::text);

  return 10;
end;
$$;
revoke all on function public.claim_daily_reward() from public, anon;
grant execute on function public.claim_daily_reward() to authenticated;

create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references public.profiles(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete restrict,
  amount_dc integer not null check (amount_dc > 0 and amount_dc <= 50000),
  status text not null default 'completed'
    check (status in ('completed', 'refunded')),
  idempotency_key text not null,
  created_at timestamptz not null default now(),
  unique (buyer_id, project_id),
  unique (buyer_id, idempotency_key)
);
create index if not exists purchases_buyer_idx
  on public.purchases (buyer_id, created_at desc);

alter table public.purchases enable row level security;
revoke all on public.purchases from anon, authenticated;
grant select on public.purchases to authenticated;

drop policy if exists "Users read their own purchases" on public.purchases;
create policy "Users read their own purchases"
on public.purchases for select
to authenticated
using (buyer_id = (select auth.uid()));

-- Purchase runs atomically in Postgres. The buyer ID is always auth.uid(),
-- never a browser-supplied user ID or price.
create or replace function public.purchase_project(
  p_project_id uuid,
  p_idempotency_key text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_buyer_id uuid := auth.uid();
  v_owner_id uuid;
  v_price integer;
  v_status text;
  v_balance bigint;
  v_purchase_id uuid;
begin
  if v_buyer_id is null then
    raise exception 'Authentication required';
  end if;
  if p_idempotency_key is null
     or char_length(p_idempotency_key) < 8
     or char_length(p_idempotency_key) > 100 then
    raise exception 'Invalid idempotency key';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_buyer_id::text, 0)
  );

  select id into v_purchase_id
  from public.purchases
  where buyer_id = v_buyer_id and project_id = p_project_id;

  if v_purchase_id is not null then
    return v_purchase_id;
  end if;

  select owner_id, price_dc, review_status
    into v_owner_id, v_price, v_status
  from public.projects
  where id = p_project_id
  for update;

  if not found or v_status <> 'approved' then
    raise exception 'Project is not available for purchase';
  end if;
  if v_owner_id = v_buyer_id then
    raise exception 'You cannot purchase your own project';
  end if;
  if v_price <= 0 then
    raise exception 'This project is free';
  end if;

  select coalesce(sum(amount_delta), 0)::bigint
    into v_balance
  from public.wallet_ledger
  where user_id = v_buyer_id;

  if v_balance < v_price then
    raise exception 'Not enough Dark Coins';
  end if;

  insert into public.purchases
    (buyer_id, project_id, amount_dc, idempotency_key)
  values
    (v_buyer_id, p_project_id, v_price, p_idempotency_key)
  returning id into v_purchase_id;

  insert into public.wallet_ledger
    (user_id, amount_delta, reason, reference_id, idempotency_key)
  values
    (v_buyer_id, -v_price, 'project_purchase', v_purchase_id,
     'purchase:' || v_buyer_id::text || ':' || p_idempotency_key);

  return v_purchase_id;
end;
$$;
revoke all on function public.purchase_project(uuid, text) from public, anon;
grant execute on function public.purchase_project(uuid, text) to authenticated;

-- Creator XP is recorded separately from Dark Coins. It has no client write path.
create table if not exists public.creator_xp_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  xp_delta integer not null check (xp_delta between 1 and 10000),
  reason text not null
    check (reason in ('approved_project', 'helpful_contribution',
                      'quality_update', 'moderator_award')),
  reference_id uuid,
  idempotency_key text not null unique,
  created_at timestamptz not null default now()
);
create index if not exists creator_xp_user_idx
  on public.creator_xp_ledger (user_id, created_at desc);

alter table public.creator_xp_ledger enable row level security;
revoke all on public.creator_xp_ledger from anon, authenticated;
grant select on public.creator_xp_ledger to authenticated;

drop policy if exists "Users read their own creator XP" on public.creator_xp_ledger;
create policy "Users read their own creator XP"
on public.creator_xp_ledger for select
to authenticated
using (user_id = (select auth.uid()));

-- Ensure all community tables stay protected if default privileges are broad.
-- RLS is enabled above and explicit grants restrict the exposed operations.
