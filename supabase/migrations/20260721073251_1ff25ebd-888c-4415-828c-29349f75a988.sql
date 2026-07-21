
-- Roles enum
create type public.app_role as enum ('tenant', 'landlord', 'admin');

-- Profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.profiles to authenticated;
grant all on public.profiles to service_role;
grant select on public.profiles to anon;
alter table public.profiles enable row level security;
create policy "Profiles are viewable by everyone"
  on public.profiles for select using (true);
create policy "Users can insert own profile"
  on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update to authenticated using (auth.uid() = id);

-- User roles
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can view own roles"
  on public.user_roles for select to authenticated using (auth.uid() = user_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- Properties
create table public.properties (
  id uuid primary key default gen_random_uuid(),
  landlord_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  state text not null,
  city text not null,
  area text,
  latitude double precision,
  longitude double precision,
  price numeric not null,
  agreement_fee numeric default 0,
  commission numeric default 0,
  caution_fee numeric default 0,
  service_charge numeric default 0,
  bedrooms int not null default 1,
  bathrooms int not null default 1,
  parking boolean default false,
  house_type text not null default 'Apartment',
  water_source text,
  electricity text,
  internet text,
  security text,
  road_condition text,
  flood_risk text,
  amenities text[] default '{}',
  images text[] default '{}',
  available boolean not null default true,
  views int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.properties to authenticated;
grant select on public.properties to anon;
grant all on public.properties to service_role;
alter table public.properties enable row level security;
create policy "Available properties are public"
  on public.properties for select using (available = true or landlord_id = auth.uid());
create policy "Landlords can insert own properties"
  on public.properties for insert to authenticated with check (auth.uid() = landlord_id);
create policy "Landlords can update own properties"
  on public.properties for update to authenticated using (auth.uid() = landlord_id);
create policy "Landlords can delete own properties"
  on public.properties for delete to authenticated using (auth.uid() = landlord_id);

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end; $$;
create trigger profiles_updated before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger properties_updated before update on public.properties
  for each row execute function public.set_updated_at();

-- Auto create profile + default tenant role on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  requested_role public.app_role;
begin
  insert into public.profiles (id, full_name, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.email),
    new.raw_user_meta_data->>'phone'
  );
  requested_role := case
    when new.raw_user_meta_data->>'role' = 'landlord' then 'landlord'::public.app_role
    else 'tenant'::public.app_role
  end;
  insert into public.user_roles (user_id, role) values (new.id, requested_role);
  return new;
end; $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
