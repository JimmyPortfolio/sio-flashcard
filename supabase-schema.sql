-- SIO FLASH: initial schema with row-level security.
-- Run in Supabase SQL Editor. Never expose a service-role key in the frontend.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Étudiant SIO' check (char_length(display_name) between 1 and 32),
  role text not null default 'student' check (role in ('student','moderator','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb check (pg_column_size(data) < 950000),
  updated_at timestamptz not null default now()
);
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  body text not null check (char_length(body) between 1 and 2000),
  active boolean not null default true,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);
create table if not exists public.admin_audit (
  id bigint generated always as identity primary key,
  actor_id uuid not null references auth.users(id),
  action text not null check (char_length(action) between 1 and 100),
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin') $$;
create or replace function public.is_moderator_or_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('moderator','admin')) $$;
revoke all on function public.is_admin() from public;
revoke all on function public.is_moderator_or_admin() from public;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_moderator_or_admin() to authenticated;

-- Automatically create a normal student profile after signup; never trust a client-supplied role.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public
as $$ begin
  insert into public.profiles(id,display_name,role)
  values(new.id,coalesce(nullif(left(new.raw_user_meta_data->>'display_name',32),''),'Étudiant SIO'),'student')
  on conflict(id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Prevent a non-admin user from escalating their own role through profile updates.
create or replace function public.guard_profile_role()
returns trigger language plpgsql security definer set search_path=public
as $$ begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'role change denied';
  end if;
  return new;
end; $$;
drop trigger if exists protect_profile_role on public.profiles;
create trigger protect_profile_role before update on public.profiles
for each row execute procedure public.guard_profile_role();

alter table public.profiles enable row level security;
alter table public.user_data enable row level security;
alter table public.announcements enable row level security;
alter table public.admin_audit enable row level security;

-- Profiles: users read/update their own profile (role trigger protects role); admin may view/manage all.
drop policy if exists profile_select_self_or_admin on public.profiles;
create policy profile_select_self_or_admin on public.profiles for select to authenticated
using (id=auth.uid() or public.is_admin());
drop policy if exists profile_update_self on public.profiles;
create policy profile_update_self on public.profiles for update to authenticated
using (id=auth.uid() or public.is_admin()) with check (id=auth.uid() or public.is_admin());
drop policy if exists profile_admin_insert on public.profiles;
create policy profile_admin_insert on public.profiles for insert to authenticated
with check (public.is_admin());

-- User cloud data: strictly per-account.
drop policy if exists user_data_select_own on public.user_data;
create policy user_data_select_own on public.user_data for select to authenticated using (user_id=auth.uid());
drop policy if exists user_data_insert_own on public.user_data;
create policy user_data_insert_own on public.user_data for insert to authenticated with check (user_id=auth.uid());
drop policy if exists user_data_update_own on public.user_data;
create policy user_data_update_own on public.user_data for update to authenticated using (user_id=auth.uid()) with check (user_id=auth.uid());
drop policy if exists user_data_admin_read on public.user_data;
create policy user_data_admin_read on public.user_data for select to authenticated using (public.is_admin());
-- Public can read active announcements; admin/moderator manages them.
drop policy if exists announcement_public_read on public.announcements;
create policy announcement_public_read on public.announcements for select to anon,authenticated using (active=true or public.is_moderator_or_admin());
drop policy if exists announcement_staff_insert on public.announcements;
create policy announcement_staff_insert on public.announcements for insert to authenticated with check (public.is_moderator_or_admin() and created_by=auth.uid());
drop policy if exists announcement_staff_update on public.announcements;
create policy announcement_staff_update on public.announcements for update to authenticated using (public.is_moderator_or_admin()) with check (public.is_moderator_or_admin());
drop policy if exists announcement_staff_delete on public.announcements;
create policy announcement_staff_delete on public.announcements for delete to authenticated using (public.is_moderator_or_admin());
-- Audit logs: admins can read and write their own audit events only.
drop policy if exists audit_admin_read on public.admin_audit;
create policy audit_admin_read on public.admin_audit for select to authenticated using (public.is_admin());
drop policy if exists audit_admin_insert on public.admin_audit;
create policy audit_admin_insert on public.admin_audit for insert to authenticated with check (public.is_admin() and actor_id=auth.uid());

-- Limit grants to app roles. RLS still filters every row.
revoke all on public.profiles,public.user_data,public.announcements,public.admin_audit from anon;
grant select,insert,update on public.profiles to authenticated;
grant select,insert,update on public.user_data to authenticated;
grant select,insert,update,delete on public.announcements to authenticated;
grant select,insert on public.admin_audit to authenticated;
grant select on public.announcements to anon;

-- IMPORTANT: promote only your own confirmed account after signup, using the SQL editor:
-- update public.profiles set role='admin' where id=(select id from auth.users where email='YOUR_EMAIL_HERE');
