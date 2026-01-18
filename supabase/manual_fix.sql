-- STEP 1: Run this to DISABLE the automatic trigger
-- This will stop the "Database error saving new user"

drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();

-- STEP 2: Now go click "Setup Demo Data" in your browser.
-- It will succeed (but you won't be able to login yet).

-- STEP 3: AFTER clicking the button, run this block to manually create the profiles:

insert into public.users (id, email, full_name, role)
select 
  id, 
  email, 
  raw_user_meta_data->>'full_name', 
  (raw_user_meta_data->>'role')::user_role
from auth.users
where id not in (select id from public.users);

-- STEP 4: Ensure Access
alter table public.users enable row level security;
drop policy if exists "Enable read access for all users" on public.users;
create policy "Enable read access for all users" on public.users for select using (true);
