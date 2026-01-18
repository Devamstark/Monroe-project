-- 1. Sync existing users from auth.users to public.users
-- This fixes the "0 rows" error for accounts you already created

insert into public.users (id, email, full_name, role)
select 
  id, 
  email, 
  raw_user_meta_data->>'full_name', 
  coalesce((raw_user_meta_data->>'role')::user_role, 'student')
from auth.users
where id not in (select id from public.users);

-- 2. Enable the Trigger for FUTURE users
-- This ensures that when you sign up next time, it works automatically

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

-- Drop trigger if currently broken
drop trigger if exists on_auth_user_created on auth.users;

-- Re-create properly
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 3. Confirm RLS is fixed (Running this again is safe)
drop policy if exists "Admins view all users" on public.users;
drop policy if exists "Faculty view students" on public.users;

create policy "Admins view all users" on public.users 
for select using (
  (select role from public.users where id = auth.uid()) in ('admin', 'sys_admin')
);

create policy "Faculty view students" on public.users 
for select using (
  (select role from public.users where id = auth.uid()) = 'faculty' and role = 'student'
);
