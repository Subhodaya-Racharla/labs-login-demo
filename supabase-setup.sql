-- Run this in Supabase Dashboard → SQL Editor

create table demo_users (
  id uuid default gen_random_uuid() primary key,
  username text unique not null,
  password_hash text not null,
  created_at timestamptz default now()
);

-- Disable Row Level Security for demo (enable + add policies for production)
alter table demo_users disable row level security;
