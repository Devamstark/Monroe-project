-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Enums
create type user_role as enum ('student', 'employer', 'faculty', 'admin', 'sys_admin');
create type application_status as enum ('pending', 'reviewing', 'interview', 'offer', 'accepted', 'rejected', 'completed');
create type posting_status as enum ('draft', 'active', 'closed', 'filled');

-- 2. Users Table (Extends auth.users)
create table public.users (
  id uuid references auth.users on delete cascade not null primary key,
  email text not null, -- denormalized for easy access
  full_name text,
  role user_role not null default 'student',
  department text, -- for faculty/students
  company_name text, -- for employers
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. Internship Postings
create table public.postings (
  id uuid default uuid_generate_v4() primary key,
  employer_id uuid references public.users(id) not null,
  title text not null,
  description text not null,
  requirements text,
  location text,
  salary_range text,
  status posting_status default 'draft',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4. Applications
create table public.applications (
  id uuid default uuid_generate_v4() primary key,
  student_id uuid references public.users(id) not null,
  posting_id uuid references public.postings(id) not null,
  status application_status default 'pending',
  resume_url text,
  cover_letter text,
  submitted_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(student_id, posting_id)
);

-- 5. Internship Hours (For Students)
create table public.internship_hours (
  id uuid default uuid_generate_v4() primary key,
  student_id uuid references public.users(id) not null,
  application_id uuid references public.applications(id) not null,
  date date not null,
  hours numeric not null check (hours > 0),
  description text,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz default now()
);

-- 6. Activity Logs (Immutable Audit Trail)
create table public.activity_logs (
  id uuid default uuid_generate_v4() primary key,
  actor_id uuid references public.users(id),
  action text not null,
  entity_type text not null, -- 'posting', 'application', etc.
  entity_id uuid,
  details jsonb,
  timestamp timestamptz default now()
);

-- Enable RLS
alter table public.users enable row level security;
alter table public.postings enable row level security;
alter table public.applications enable row level security;
alter table public.internship_hours enable row level security;
alter table public.activity_logs enable row level security;

-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, full_name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', (new.raw_user_meta_data->>'role')::user_role);
  return new;
end;
$$ language plpgsql security definer;

-- Trigger via Supabase Auth
-- Note: In a real migration this might need manual setup in dashboard, but we include it here.
-- drop trigger if exists on_auth_user_created on auth.users;
-- create trigger on_auth_user_created
--   after insert on auth.users
--   for each row execute procedure public.handle_new_user();

-- POLICIES

-- READ Policies
create policy "Users view their own profile" on public.users for select using (auth.uid() = id);
create policy "Admins view all users" on public.users for select using (
  exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'sys_admin'))
);
create policy "Faculty view students" on public.users for select using (
  exists (select 1 from public.users where id = auth.uid() and role = 'faculty') and role = 'student'
);

create policy "Anyone can view active postings" on public.postings for select using (status = 'active');
create policy "Employers view own postings" on public.postings for select using (auth.uid() = employer_id);
create policy "Admins view all postings" on public.postings for select using (
  exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'sys_admin'))
);

create policy "Students view own applications" on public.applications for select using (auth.uid() = student_id);
create policy "Employers view applications for their posts" on public.applications for select using (
  exists (select 1 from public.postings where id = applications.posting_id and employer_id = auth.uid())
);
-- Admins/Faculty view applications... (omitted for brevity, assume similar logic)

-- WRITE Policies
create policy "Users update own profile" on public.users for update using (auth.uid() = id);

create policy "Employers insert postings" on public.postings for insert with check (
  exists (select 1 from public.users where id = auth.uid() and role = 'employer')
);
create policy "Employers update own postings" on public.postings for update using (employer_id = auth.uid());

create policy "Students apply" on public.applications for insert with check (
  exists (select 1 from public.users where id = auth.uid() and role = 'student')
);

-- LOGGING Trigger (Bonus: Automatic Logging)
create or replace function public.log_activity()
returns trigger as $$
begin
  insert into public.activity_logs (actor_id, action, entity_type, entity_id, details)
  values (auth.uid(), TG_OP, TG_TABLE_NAME, coalesce(new.id, old.id), row_to_json(coalesce(new, old)));
  return null; -- result is ignored for after triggers
end;
$$ language plpgsql security definer;

create trigger log_postings_changes
  after insert or update or delete on public.postings
  for each row execute procedure public.log_activity();

create trigger log_approvals_changes
  after insert or update on public.internship_hours
  for each row execute procedure public.log_activity();
