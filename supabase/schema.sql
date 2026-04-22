-- Mass Protocol 2025 — Supabase Schema
-- Run this in the Supabase SQL editor for your project.

create table if not exists workout_completions (
  id                  uuid primary key default gen_random_uuid(),
  completed_at        timestamptz default now(),
  day_index           integer not null,
  day_label           text not null,
  day_subtitle        text not null,
  day_color           text not null,
  exercises_completed jsonb not null default '[]',
  notes               text not null default '',
  created_at          timestamptz default now()
);

-- Enable Row Level Security
alter table workout_completions enable row level security;

-- Allow all operations via anon key (no auth required for now)
create policy "Allow all"
  on workout_completions
  for all
  using (true)
  with check (true);
