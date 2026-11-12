create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  target_level text,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  topic text,
  status text not null default 'active' check (status in ('active', 'finished')),
  started_at timestamptz not null default now(),
  ended_at timestamptz
);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references sessions(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  lang text not null check (lang in ('en', 'uz', 'ru')),
  content text not null,
  meta jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists messages_session_idx on messages (session_id, created_at);