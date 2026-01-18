-- ⚠️ DANGER: COMPLETE RESET SCRIPT
-- Run this in Supabase SQL Editor to wipe all data and users

-- 1. Wipe Public Data
truncate table public.activity_logs cascade;
truncate table public.internship_hours cascade;
truncate table public.applications cascade;
truncate table public.postings cascade;
delete from public.users; -- Truncate can be tricky with FKs sometimes

-- 2. Wipe Auth Users
-- This deletes all registered accounts from Supabase Auth
delete from auth.users;

-- 3. Re-Verify Trigger (Crucial for next signup)
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, full_name, role)
  values (
    new.id, 
    new.email, 
    new.raw_user_meta_data->>'full_name', 
    coalesce((new.raw_user_meta_data->>'role')::user_role, 'student')
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 4. Guaranteed Access Policy
-- Ensure we can definitely read the user profile after login
alter table public.users enable row level security;
drop policy if exists "Enable read access for all users" on public.users;
create policy "Enable read access for all users" on public.users for select using (true);
