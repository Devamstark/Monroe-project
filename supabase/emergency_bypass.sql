-- NUCLEAR OPTION: Bypass RLS for users table completely to allow login
-- Use this ONLY for debugging. It allows anyone to view the users table.

alter table public.users disable row level security;
alter table public.users enable row level security;

-- Create a "read all" policy for everyone
drop policy if exists "Enable read access for all users" on public.users;
create policy "Enable read access for all users" on public.users for select using (true);

-- Re-run the sync just in case
insert into public.users (id, email, full_name, role)
select 
  id, 
  email, 
  raw_user_meta_data->>'full_name', 
  coalesce((raw_user_meta_data->>'role')::user_role, 'student')
from auth.users
where id not in (select id from public.users);
