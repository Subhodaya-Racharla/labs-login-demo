-- Run this in Supabase Dashboard → SQL Editor
-- (If you already ran the old version, drop and recreate)

drop table if exists demo_users;

create table demo_users (
  id uuid default gen_random_uuid() primary key,
  username text unique not null,
  password text not null,
  created_at timestamptz default now()
);

alter table demo_users disable row level security;
