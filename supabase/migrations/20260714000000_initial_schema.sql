create table public.reference_content (
  id text primary key,
  category text not null check (category in ('principle', 'platform')),
  position integer not null default 0,
  title_en text not null,
  title_zh_cn text not null,
  title_zh_tw text not null,
  summary_en text not null,
  summary_zh_cn text not null,
  summary_zh_tw text not null,
  details jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index reference_content_category_position_idx
  on public.reference_content (category, position);

alter table public.reference_content enable row level security;

create policy "Reference content is publicly readable"
  on public.reference_content
  for select
  to anon, authenticated
  using (true);

create type public.history_kind as enum ('draft', 'analysis', 'transmute');

create table public.user_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind public.history_kind not null,
  source_text text not null check (char_length(source_text) between 3 and 5000),
  language text not null check (language in ('en', 'zh-CN', 'zh-TW')),
  target_platform text check (
    target_platform is null
    or target_platform in ('all', 'xhs', 'douyin', 'x', 'instagram', 'facebook')
  ),
  tone text check (tone is null or tone in ('editorial', 'punchy', 'narrative')),
  result jsonb,
  created_at timestamptz not null default now(),
  check (
    (kind = 'draft' and result is null)
    or (kind in ('analysis', 'transmute') and result is not null)
  )
);

create index user_history_user_created_idx
  on public.user_history (user_id, created_at desc);

alter table public.user_history enable row level security;

create policy "Users can read their own history"
  on public.user_history
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own history"
  on public.user_history
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can delete their own history"
  on public.user_history
  for delete
  to authenticated
  using (auth.uid() = user_id);

grant select on public.reference_content to anon, authenticated;
grant select, insert, delete on public.user_history to authenticated;
