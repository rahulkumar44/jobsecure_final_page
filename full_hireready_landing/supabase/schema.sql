-- JobSecure lead database. Run this once in Supabase Dashboard → SQL Editor.
create type public.lead_status as enum ('new', 'contacted', 'qualified', 'paid', 'in_progress', 'completed', 'lost');
create type public.payment_status as enum ('unpaid', 'pending', 'paid', 'refunded', 'failed');

create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 3 and 100),
  email text not null check (char_length(email) <= 254),
  phone text not null check (char_length(phone) between 10 and 20),
  selected_package text,
  source text not null default 'website',
  status public.lead_status not null default 'new',
  payment_status public.payment_status not null default 'unpaid',
  notes text,
  last_contacted_at timestamptz,
  consent_version text not null default '2026-09-12',
  consented_at timestamptz not null default now(),
  assigned_to uuid references auth.users(id) on delete set null
);

create index leads_created_at_idx on public.leads (created_at desc);
create index leads_status_idx on public.leads (status);
create index leads_email_idx on public.leads (email);

create or replace function public.set_updated_at()
returns trigger language plpgsql security invoker set search_path = public as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger leads_set_updated_at before update on public.leads
for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.leads enable row level security;

-- The security-definer function lets policies test the allowlist without exposing it.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

grant execute on function public.is_admin() to authenticated;

create policy "Admin can read own allowlist entry" on public.admin_users
for select to authenticated using (user_id = auth.uid());

create policy "Admins can view leads" on public.leads
for select to authenticated using (public.is_admin());

create policy "Admins can update leads" on public.leads
for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- The server uses the service-role key for inserts, so public visitors cannot read or insert directly.
-- After creating your administrator in Supabase Authentication → Users, run:
-- insert into public.admin_users (user_id) values ('PASTE-THE-AUTH-USER-UUID-HERE');
