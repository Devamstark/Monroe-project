-- FIX INFINITE RECURSION IN RLS POLICIES
-- Run this script in standard Supabase SQL Editor

-- 1. Create a secure function to check user role without triggering RLS recursively
-- This function runs with "security definer" privileges (admin rights), 
-- allowing it to peek at the users table safely.

create or replace function public.get_my_role()
returns user_role
language sql
security definer
set search_path = public
stable
as $$
  select role from public.users where id = auth.uid();
$$;

-- 2. Drop the problematic recursive policies

drop policy if exists "Admins view all users" on public.users;
drop policy if exists "Faculty view students" on public.users;
drop policy if exists "Admins view all postings" on public.postings;
drop policy if exists "Employers insert postings" on public.postings;
drop policy if exists "Students apply" on public.applications;

-- 3. Re-create policies using the safe function

-- Users Table Policies
create policy "Admins view all users" on public.users 
for select using (
  get_my_role() in ('admin', 'sys_admin')
);

create policy "Faculty view students" on public.users 
for select using (
  get_my_role() = 'faculty' and role = 'student'
);

-- Postings Table Policies
create policy "Admins view all postings" on public.postings 
for select using (
  get_my_role() in ('admin', 'sys_admin')
);

create policy "Employers insert postings" on public.postings 
for insert with check (
  get_my_role() = 'employer'
);

-- Applications Table Policies
create policy "Students apply" on public.applications 
for insert with check (
  get_my_role() = 'student'
);

-- Note: The "Admins/Faculty view applications" policy was omitted in original text, adding it now for completeness:
create policy "Admins and Faculty view all applications" on public.applications 
for select using (
  get_my_role() in ('admin', 'sys_admin', 'faculty')
);
