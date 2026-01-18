-- RUN THIS SCRIPT TO FIX THE "500" ERRORS
-- This deletes the broken automation so you can at least create the accounts.

-- 1. DELETE THE BROKEN TRIGGER
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();

-- 2. CREATE A MANUAL SYNC FUNCTION
-- You will run this anytime you create a new user.
create or replace function public.sync_users()
returns void
language sql
security definer
as $$
  insert into public.users (id, email, full_name, role)
  select 
    id, 
    email, 
    raw_user_meta_data->>'full_name', 
    coalesce((raw_user_meta_data->>'role')::user_role, 'student')
  from auth.users
  where id not in (select id from public.users);
$$;

-- 3. ENSURE PERMISSIONS
alter table public.users enable row level security;
drop policy if exists "Enable read access for all users" on public.users;
create policy "Enable read access for all users" on public.users for select using (true);

-- 4. RUN SYNC NOW (in case any users were actually created)
select public.sync_users();
