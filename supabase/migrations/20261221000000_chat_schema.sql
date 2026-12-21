-- Chat schema. There are no accounts: every visitor uses the public API key,
-- so the constraints, grants and policies here are the only protection.
-- Presence, typing and unread state are never stored.

create table public.channel (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (name ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(name) <= 32),
  topic text not null default '' check (char_length(topic) <= 120),
  created_at timestamptz not null default now()
);

create table public.message (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.channel (id) on delete cascade,
  parent_id uuid references public.message (id) on delete cascade,
  content text not null check (char_length(content) <= 4000 and content ~ '\S'),
  -- Copied from the sender's session, because users aren't stored
  user_name text not null check (char_length(user_name) between 2 and 20 and user_name !~ '\s'),
  user_icon text not null check (user_icon ~ '^[a-z]{1,20}$'),
  -- Names mentioned in the content
  mentions text[] not null default '{}' check (cardinality(mentions) <= 20),
  created_at timestamptz not null default now()
);

create index message_channel_created_idx on public.message (channel_id, created_at);
create index message_parent_created_idx on public.message (parent_id, created_at)
  where parent_id is not null;

-- Threads are one level deep and stay in their parent's channel.
create function public.check_message_parent() returns trigger
language plpgsql set search_path = '' as $$
begin
  if not exists (
    select 1 from public.message
    where id = new.parent_id
      and parent_id is null
      and channel_id = new.channel_id
  ) then
    raise exception 'A reply must belong to a top-level message in the same channel'
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger message_parent_check
  before insert on public.message
  for each row when (new.parent_id is not null)
  execute function public.check_message_parent();

-- Access: messages are insert-only, and created_at can't be set by a client.
revoke all on public.channel, public.message from anon, authenticated;
grant select, delete on public.channel to anon;
grant insert (name, topic), update (name, topic) on public.channel to anon;
grant select on public.message to anon;
grant insert (id, channel_id, parent_id, content, user_name, user_icon, mentions)
  on public.message to anon;

alter table public.channel enable row level security;
alter table public.message enable row level security;

create policy "Anyone can read channels" on public.channel
  for select to anon using (true);
create policy "Anyone can create channels" on public.channel
  for insert to anon with check (true);
-- #general always exists, so visitors have somewhere to land.
create policy "Anyone can edit channels except general" on public.channel
  for update to anon using (name <> 'general') with check (name <> 'general');
create policy "Anyone can delete channels except general" on public.channel
  for delete to anon using (name <> 'general');

create policy "Anyone can read messages" on public.message
  for select to anon using (true);
create policy "Anyone can send messages" on public.message
  for insert to anon with check (true);

alter publication supabase_realtime add table public.channel, public.message;
