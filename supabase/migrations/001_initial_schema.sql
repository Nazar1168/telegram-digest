-- Channels pool
create table channels (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  name text not null default '',
  telegram_url text not null default '',
  created_at timestamptz not null default now()
);

-- User subscriptions to channels
create table subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  channel_id uuid not null references channels(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, channel_id)
);

-- Raw telegram messages
create table messages (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references channels(id) on delete cascade,
  telegram_message_id text not null,
  text text not null default '',
  original_url text not null default '',
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique(channel_id, telegram_message_id)
);

-- AI summaries
create table summaries (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references messages(id) on delete cascade,
  title text not null,
  summary text not null,
  topic text not null,
  importance text not null,
  keywords text[] not null default '{}',
  cluster_id uuid,
  created_at timestamptz not null default now()
);

-- Daily digests per user
create table daily_digests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  digest_date date not null,
  overview text not null,
  created_at timestamptz not null default now(),
  unique(user_id, digest_date)
);

-- RLS
alter table channels enable row level security;
alter table subscriptions enable row level security;
alter table messages enable row level security;
alter table summaries enable row level security;
alter table daily_digests enable row level security;

-- Channels: readable by all authenticated users
create policy "channels_select" on channels for select to authenticated using (true);
create policy "channels_insert" on channels for insert to authenticated with check (true);

-- Subscriptions: users manage their own
create policy "subscriptions_select" on subscriptions for select to authenticated using (user_id = auth.uid());
create policy "subscriptions_insert" on subscriptions for insert to authenticated with check (user_id = auth.uid());
create policy "subscriptions_delete" on subscriptions for delete to authenticated using (user_id = auth.uid());

-- Messages: readable by authenticated
create policy "messages_select" on messages for select to authenticated using (true);

-- Summaries: readable by authenticated
create policy "summaries_select" on summaries for select to authenticated using (true);

-- Digests: users read their own
create policy "digests_select" on daily_digests for select to authenticated using (user_id = auth.uid());

-- Indexes
create index idx_messages_channel on messages(channel_id);
create index idx_messages_published on messages(published_at);
create index idx_summaries_message on summaries(message_id);
create index idx_summaries_topic on summaries(topic);
create index idx_subscriptions_user on subscriptions(user_id);
create index idx_daily_digests_user_date on daily_digests(user_id, digest_date);
