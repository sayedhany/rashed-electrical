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
