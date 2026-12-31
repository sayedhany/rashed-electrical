-- ============================================================================
-- SH Workshop Tracker — Supabase PostgreSQL Schema & Role-Ready RLS
-- Run this in Supabase SQL Editor BEFORE running seed.sql
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Profiles (ready for future team expansion: owner / engineer / technician / accountant)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  phone text not null default '',
  role text not null default 'technician'
    check (role in ('owner', 'engineer', 'technician', 'accountant')),
  created_at timestamptz not null default now()
);

-- Automatically create profile on signup: first user becomes 'owner', subsequent users 'technician'
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  user_count int;
  assigned_role text;
begin
  select count(*) into user_count from public.profiles;
  if user_count = 0 then
    assigned_role := 'owner';
  else
    assigned_role := 'technician';
  end if;

  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    assigned_role
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Helper function to read current user's role
create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

-- 2. Customers / B2B Leads
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  company_name text not null default '',
  phone_whatsapp text not null default '',
  email text not null default '',
  area text not null default '',
  sector text not null default '',
  priority text not null default 'Tier 1 - High B2B',
  decision_maker text not null default '',
  address_note text not null default '',
  target_products text not null default '',
  outreach_status text not null default 'لم يبدأ',
  next_followup_at date,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Suppliers Directory
create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default '',
  subcategory text not null default '',
  brands_or_items text not null default '',
  area text not null default '',
  phone_whatsapp text not null default '',
  email text not null default '',
  website text not null default '',
  address text not null default '',
  used_for_products text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- 4. Inquiries (WhatsApp / Site Form / Calls)
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  customer_id uuid references public.customers (id) on delete set null,
  customer_name text not null default '',
  company_name text not null default '',
  phone_whatsapp text not null default '',
  area text not null default '',
  source text not null default 'whatsapp'
    check (source in ('whatsapp', 'website', 'phone', 'walkin', 'referral')),
  panel_type text not null default 'distribution'
    check (panel_type in ('distribution', 'motor', 'ats', 'vfd', 'plc', 'bms', 'fire', 'pfc', 'custom')),
  power_rating text not null default '',
  tier_preference text not null default 'both'
    check (tier_preference in ('both', 'tier1', 'tier2')),
  stage text not null default 'new'
    check (stage in ('new', 'quoting', 'quote_sent', 'follow_up', 'approved', 'lost')),
  next_followup_at date,
  estimated_value_egp numeric not null default 0,
  notes text not null default '',
  attachments jsonb not null default '[]'::jsonb,
  assigned_to text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Quotations (supports revisions R0, R1, R2 and dual-tier prices)
create table if not exists public.quotations (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references public.inquiries (id) on delete cascade,
  quote_number text not null,
  revision text not null default 'R0',
  title text not null default '',
  tier1_price_egp numeric,
  tier2_price_egp numeric,
  selected_price_egp numeric not null default 0,
  estimated_cost_egp numeric not null default 0,
  vat_included boolean not null default false,
  sent_at date,
  valid_days int not null default 7,
  status text not null default 'draft'
    check (status in ('draft', 'sent', 'accepted', 'rejected', 'superseded')),
  pdf_url text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- 6. Work Orders (Workshop Production Tracking)
create table if not exists public.work_orders (
  id uuid primary key default gen_random_uuid(),
  wo_number text not null unique,
  inquiry_id uuid references public.inquiries (id) on delete set null,
  quotation_id uuid references public.quotations (id) on delete set null,
  customer_id uuid references public.customers (id) on delete set null,
  customer_name text not null default '',
  company_name text not null default '',
  phone_whatsapp text not null default '',
  panel_title text not null default '',
  panel_type text not null default 'distribution'
    check (panel_type in ('distribution', 'motor', 'ats', 'vfd', 'plc', 'bms', 'fire', 'pfc', 'custom')),
  quantity int not null default 1,
  stage text not null default 'procurement'
    check (stage in ('procurement', 'mechanical', 'assembly', 'wiring', 'qc_testing', 'ready_delivery', 'delivered')),
  due_date date,
  delivered_at date,
  warranty_end_date date,
  contract_value_egp numeric not null default 0,
  assigned_to text not null default '',
  qc_checklist jsonb not null default '{
    "continuity": false,
    "megger": false,
    "interlock": false,
    "phase_sequence": false,
    "wire_numbering": false,
    "as_built_printed": false,
    "photos_taken": false
  }'::jsonb,
  procurement_items jsonb not null default '[]'::jsonb,
  photos jsonb not null default '[]'::jsonb,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Payments (Customer Collections per Work Order)
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  work_order_id uuid not null references public.work_orders (id) on delete cascade,
  label text not null default 'دفعة',
  amount_egp numeric not null default 0,
  paid_at date not null default current_date,
  method text not null default 'instapay'
    check (method in ('cash', 'instapay', 'bank_transfer', 'vodafone_cash', 'cheque')),
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- 8. Job Expenses (Actual Cost per Work Order)
create table if not exists public.job_expenses (
  id uuid primary key default gen_random_uuid(),
  work_order_id uuid not null references public.work_orders (id) on delete cascade,
  category text not null default 'components'
    check (category in ('components', 'enclosure', 'copper', 'consumables', 'labor', 'transport', 'other')),
  supplier_name text not null default '',
  description text not null default '',
  amount_egp numeric not null default 0,
  spent_at date not null default current_date,
  created_at timestamptz not null default now()
);

-- 9. Activities Timeline
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null
    check (entity_type in ('inquiry', 'work_order', 'customer')),
  entity_id uuid not null,
  kind text not null default 'note'
    check (kind in ('whatsapp', 'call', 'note', 'stage_change', 'quote', 'payment', 'expense', 'qc')),
  summary text not null default '',
  created_at timestamptz not null default now()
);

-- Helpful indexes
create index if not exists idx_inquiries_stage on public.inquiries (stage);
create index if not exists idx_inquiries_followup on public.inquiries (next_followup_at);
create index if not exists idx_quotations_inquiry on public.quotations (inquiry_id);
create index if not exists idx_work_orders_stage on public.work_orders (stage);
create index if not exists idx_work_orders_due on public.work_orders (due_date);
create index if not exists idx_payments_wo on public.payments (work_order_id);
create index if not exists idx_expenses_wo on public.job_expenses (work_order_id);
create index if not exists idx_activities_entity on public.activities (entity_type, entity_id);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.customers enable row level security;
alter table public.suppliers enable row level security;
alter table public.inquiries enable row level security;
alter table public.quotations enable row level security;
alter table public.work_orders enable row level security;
alter table public.payments enable row level security;
alter table public.job_expenses enable row level security;
alter table public.activities enable row level security;

-- Profiles policies
drop policy if exists "profiles_read_own_or_owner" on public.profiles;
create policy "profiles_read_own_or_owner" on public.profiles
  for select using (auth.uid() = id or public.current_user_role() = 'owner');

drop policy if exists "profiles_update_owner" on public.profiles;
create policy "profiles_update_owner" on public.profiles
  for update using (public.current_user_role() = 'owner');

-- Full access helper roles: owner, engineer, accountant
drop policy if exists "customers_manage_staff" on public.customers;
create policy "customers_manage_staff" on public.customers
  for all using (public.current_user_role() in ('owner', 'engineer', 'accountant'))
  with check (public.current_user_role() in ('owner', 'engineer', 'accountant'));

drop policy if exists "suppliers_manage_staff" on public.suppliers;
create policy "suppliers_manage_staff" on public.suppliers
  for all using (public.current_user_role() in ('owner', 'engineer', 'accountant'))
  with check (public.current_user_role() in ('owner', 'engineer', 'accountant'));

drop policy if exists "inquiries_manage_staff" on public.inquiries;
create policy "inquiries_manage_staff" on public.inquiries
  for all using (public.current_user_role() in ('owner', 'engineer', 'accountant'))
  with check (public.current_user_role() in ('owner', 'engineer', 'accountant'));

drop policy if exists "quotations_manage_staff" on public.quotations;
create policy "quotations_manage_staff" on public.quotations
  for all using (public.current_user_role() in ('owner', 'engineer', 'accountant'))
  with check (public.current_user_role() in ('owner', 'engineer', 'accountant'));

drop policy if exists "payments_manage_finance" on public.payments;
create policy "payments_manage_finance" on public.payments
  for all using (public.current_user_role() in ('owner', 'accountant'))
  with check (public.current_user_role() in ('owner', 'accountant'));

drop policy if exists "expenses_manage_finance" on public.job_expenses;
create policy "expenses_manage_finance" on public.job_expenses
  for all using (public.current_user_role() in ('owner', 'engineer', 'accountant'))
  with check (public.current_user_role() in ('owner', 'engineer', 'accountant'));

-- Work orders: owner/engineer/accountant full access, technician can read & update production status/QC
drop policy if exists "work_orders_read_all_roles" on public.work_orders;
create policy "work_orders_read_all_roles" on public.work_orders
  for select using (public.current_user_role() in ('owner', 'engineer', 'accountant', 'technician'));

drop policy if exists "work_orders_insert_staff" on public.work_orders;
create policy "work_orders_insert_staff" on public.work_orders
  for insert with check (public.current_user_role() in ('owner', 'engineer', 'accountant'));

drop policy if exists "work_orders_update_all_roles" on public.work_orders;
create policy "work_orders_update_all_roles" on public.work_orders
  for update using (public.current_user_role() in ('owner', 'engineer', 'accountant', 'technician'));

drop policy if exists "work_orders_delete_owner" on public.work_orders;
create policy "work_orders_delete_owner" on public.work_orders
  for delete using (public.current_user_role() = 'owner');

-- Activities: all authenticated team roles can read and insert
drop policy if exists "activities_read_all" on public.activities;
create policy "activities_read_all" on public.activities
  for select using (public.current_user_role() in ('owner', 'engineer', 'accountant', 'technician'));

drop policy if exists "activities_insert_all" on public.activities;
create policy "activities_insert_all" on public.activities
  for insert with check (public.current_user_role() in ('owner', 'engineer', 'accountant', 'technician'));

-- ============================================================================
-- Storage Bucket for Attachments (Quote PDFs, Panel Photos, Specs)
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('sh-attachments', 'sh-attachments', false)
on conflict (id) do nothing;

drop policy if exists "sh_attachments_read" on storage.objects;
create policy "sh_attachments_read" on storage.objects
  for select using (bucket_id = 'sh-attachments' and auth.role() = 'authenticated');

drop policy if exists "sh_attachments_upload" on storage.objects;
create policy "sh_attachments_upload" on storage.objects
  for insert with check (bucket_id = 'sh-attachments' and auth.role() = 'authenticated');

-- ============================================================================
-- Secure RPC for Public Marketing Site Quote Form -> Inquiries Pipeline
-- ============================================================================
create or replace function public.submit_website_quote(
  p_customer_name text,
  p_phone_whatsapp text,
  p_area text default '',
  p_panel_type text default 'distribution',
  p_power_rating text default '',
  p_tier_preference text default 'both',
  p_notes text default '',
  p_locale text default 'ar'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text := left(trim(coalesce(p_customer_name, '')), 140);
  v_phone text := left(trim(coalesce(p_phone_whatsapp, '')), 60);
  v_area text := left(trim(coalesce(p_area, '')), 120);
  v_power text := left(trim(coalesce(p_power_rating, '')), 80);
  v_notes text := left(trim(coalesce(p_notes, '')), 2000);
  v_panel text;
  v_tier text;
  v_year text := to_char(current_date, 'YYYY');
  v_seq int;
  v_code text;
  v_id uuid;
begin
  if length(v_name) < 2 or length(v_phone) < 6 then
    raise exception 'Invalid name or phone';
  end if;

  v_panel := case lower(trim(coalesce(p_panel_type, '')))
    when 'distribution' then 'distribution'
    when 'motor-pump' then 'motor'
    when 'motor' then 'motor'
    when 'ats' then 'ats'
    when 'vfd' then 'vfd'
    when 'plc' then 'plc'
    when 'bms' then 'bms'
    when 'fire' then 'fire'
    when 'pfc' then 'pfc'
    else 'custom'
  end;

  v_tier := case lower(trim(coalesce(p_tier_preference, '')))
    when 'tier1' then 'tier1'
    when 'tier2' then 'tier2'
    else 'both'
  end;

  select coalesce(max(substring(code from '(\d+)$')::int), 0) + 1
    into v_seq
    from public.inquiries
    where code like 'SH-INQ-' || v_year || '-%';

  v_code := 'SH-INQ-' || v_year || '-' || lpad(v_seq::text, 3, '0');

  insert into public.inquiries (
    code, customer_name, company_name, phone_whatsapp, area,
    source, panel_type, power_rating, tier_preference,
    stage, next_followup_at, estimated_value_egp, notes, assigned_to
  ) values (
    v_code, v_name, '', v_phone, v_area,
    'website', v_panel, v_power, v_tier,
    'new', current_date, 0,
    case when v_notes <> '' then v_notes else 'طلب عبر الموقع (' || coalesce(p_locale, 'ar') || ')' end,
    'السيد هاني'
  ) returning id into v_id;

  insert into public.activities (entity_type, entity_id, kind, summary)
  values ('inquiry', v_id, 'note', 'طلب مقايسة جديد من فورم الموقع الإلكتروني (' || v_code || ').');

  return jsonb_build_object('ok', true, 'code', v_code);
end;
$$;

revoke all on function public.submit_website_quote(text, text, text, text, text, text, text, text) from public;
grant execute on function public.submit_website_quote(text, text, text, text, text, text, text, text) to anon, authenticated;
-- ============================================================================
-- SH Workshop Management System — v2 Additive Migration
-- Keeps ALL existing data (113 customers, 46 suppliers, users, inquiries, WOs)
-- Run in Supabase SQL Editor BEFORE running seed_components.sql
-- ============================================================================

-- 1. Components Catalog & Warehouse Inventory (192+ SH items)
create table if not exists public.components (
  id uuid primary key default gen_random_uuid(),
  category text not null default '',
  name_ar text not null default '',
  name_en text not null default '',
  rating_spec text not null default '',
  tier text not null default 'مشترك (Shared)',
  brand_series text not null default '',
  unit text not null default 'قطعة',
  price_min_egp numeric not null default 0,
  price_max_egp numeric not null default 0,
  typical_price_egp numeric not null default 0,
  stock_qty numeric not null default 0,
  min_stock_qty numeric not null default 0,
  location_bin text not null default '',
  used_for_panels text not null default '',
  notes text not null default '',
  updated_at timestamptz not null default now()
);

-- 2. Purchase Orders (linked to Suppliers & optionally Work Orders)
create table if not exists public.purchase_orders (
  id uuid primary key default gen_random_uuid(),
  po_number text not null unique,
  supplier_id uuid references public.suppliers (id) on delete set null,
  supplier_name text not null default '',
  supplier_phone text not null default '',
  work_order_id uuid references public.work_orders (id) on delete set null,
  status text not null default 'draft'
    check (status in ('draft', 'sent', 'partial', 'received', 'cancelled')),
  items jsonb not null default '[]'::jsonb,
  total_egp numeric not null default 0,
  paid_egp numeric not null default 0,
  expected_date date,
  received_at date,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Stock Movements Ledger (in / out / adjustment)
create table if not exists public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  component_id uuid not null references public.components (id) on delete cascade,
  work_order_id uuid references public.work_orders (id) on delete set null,
  purchase_order_id uuid references public.purchase_orders (id) on delete set null,
  movement_type text not null
    check (movement_type in ('in', 'out', 'adjustment')),
  qty numeric not null default 0,
  unit_cost_egp numeric not null default 0,
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- 4. Fixed Workshop Overhead Expenses (rent, electricity, salaries, tools...)
create table if not exists public.overhead_expenses (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'other'
    check (category in ('rent', 'electricity', 'salaries', 'tools', 'maintenance', 'marketing', 'other')),
  description text not null default '',
  amount_egp numeric not null default 0,
  spent_at date not null default current_date,
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- 5. Team Members / Technicians Directory
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default 'technician'
    check (role in ('owner', 'engineer', 'technician', 'helper', 'accountant')),
  phone text not null default '',
  specialty text not null default '',
  daily_rate_egp numeric not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 6. Additive columns on quotations & work_orders for BOM / Costing
alter table public.quotations
  add column if not exists bom_items jsonb not null default '[]'::jsonb,
  add column if not exists copper_spec jsonb,
  add column if not exists enclosure_cost_egp numeric not null default 0,
  add column if not exists consumables_pct numeric not null default 6,
  add column if not exists labor_cost_egp numeric not null default 0;

alter table public.work_orders
  add column if not exists bom_items jsonb not null default '[]'::jsonb,
  add column if not exists estimated_cost_egp numeric not null default 0;

-- Helpful indexes
create index if not exists idx_components_category on public.components (category);
create index if not exists idx_components_tier on public.components (tier);
create index if not exists idx_stock_movements_component on public.stock_movements (component_id);
create index if not exists idx_stock_movements_wo on public.stock_movements (work_order_id);
create index if not exists idx_purchase_orders_status on public.purchase_orders (status);
create index if not exists idx_purchase_orders_wo on public.purchase_orders (work_order_id);
create index if not exists idx_overhead_spent_at on public.overhead_expenses (spent_at);

-- ============================================================================
-- Row Level Security (RLS) for new tables
-- ============================================================================
alter table public.components enable row level security;
alter table public.purchase_orders enable row level security;
alter table public.stock_movements enable row level security;
alter table public.overhead_expenses enable row level security;
alter table public.team_members enable row level security;

-- Components: staff full access, technician read
drop policy if exists "components_read_all" on public.components;
create policy "components_read_all" on public.components
  for select using (public.current_user_role() in ('owner', 'engineer', 'accountant', 'technician'));

drop policy if exists "components_manage_staff" on public.components;
create policy "components_manage_staff" on public.components
  for all using (public.current_user_role() in ('owner', 'engineer', 'accountant'))
  with check (public.current_user_role() in ('owner', 'engineer', 'accountant'));

-- Purchase orders: staff full access
drop policy if exists "purchase_orders_manage_staff" on public.purchase_orders;
create policy "purchase_orders_manage_staff" on public.purchase_orders
  for all using (public.current_user_role() in ('owner', 'engineer', 'accountant'))
  with check (public.current_user_role() in ('owner', 'engineer', 'accountant'));

-- Stock movements: all roles can read/insert, staff full manage
drop policy if exists "stock_movements_read_all" on public.stock_movements;
create policy "stock_movements_read_all" on public.stock_movements
  for select using (public.current_user_role() in ('owner', 'engineer', 'accountant', 'technician'));

drop policy if exists "stock_movements_insert_all" on public.stock_movements;
create policy "stock_movements_insert_all" on public.stock_movements
  for insert with check (public.current_user_role() in ('owner', 'engineer', 'accountant', 'technician'));

drop policy if exists "stock_movements_manage_staff" on public.stock_movements;
create policy "stock_movements_manage_staff" on public.stock_movements
  for all using (public.current_user_role() in ('owner', 'engineer', 'accountant'))
  with check (public.current_user_role() in ('owner', 'engineer', 'accountant'));

-- Overhead expenses: owner & accountant only
drop policy if exists "overhead_manage_finance" on public.overhead_expenses;
create policy "overhead_manage_finance" on public.overhead_expenses
  for all using (public.current_user_role() in ('owner', 'accountant'))
  with check (public.current_user_role() in ('owner', 'accountant'));

-- Team members: all roles can read, staff manage
drop policy if exists "team_members_read_all" on public.team_members;
create policy "team_members_read_all" on public.team_members
  for select using (public.current_user_role() in ('owner', 'engineer', 'accountant', 'technician'));

drop policy if exists "team_members_manage_staff" on public.team_members;
create policy "team_members_manage_staff" on public.team_members
  for all using (public.current_user_role() in ('owner', 'engineer', 'accountant'))
  with check (public.current_user_role() in ('owner', 'engineer', 'accountant'));

-- Grants
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;

-- Default Owner Team Member (idempotent)
insert into public.team_members (id, name, role, phone, specialty, daily_rate_egp, active)
values (
  'e41b9d20-5c7e-4b3a-9f1a-123456789001',
  'السيد هاني',
  'owner',
  '0115 580 4733',
  'تصميم وإشراف وتجميع لوحات',
  0,
  true
) on conflict (id) do nothing;
