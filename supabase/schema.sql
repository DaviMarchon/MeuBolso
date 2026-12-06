-- Execute no SQL Editor do seu projeto Supabase.
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  description text not null check (char_length(btrim(description)) between 1 and 100),
  kind text not null check (kind in ('income','expense')),
  amount_cents bigint not null check (amount_cents between 1 and 9999999999),
  category text not null check ((kind = 'income' and category in ('Salário','Freelance','Outros')) or (kind = 'expense' and category in ('Alimentação','Transporte','Moradia','Lazer','Saúde','Educação','Outros'))),
  created_at timestamptz not null default now()
);
create index if not exists transactions_user_date_idx on public.transactions(user_id, created_at desc);
alter table public.transactions enable row level security;
revoke all on public.transactions from anon, authenticated;
grant select, insert, update, delete on public.transactions to authenticated;
drop policy if exists own_select on public.transactions;
drop policy if exists own_insert on public.transactions;
drop policy if exists own_update on public.transactions;
drop policy if exists own_delete on public.transactions;
create policy own_select on public.transactions for select to authenticated using ((select auth.uid()) = user_id);
create policy own_insert on public.transactions for insert to authenticated with check ((select auth.uid()) = user_id);
create policy own_update on public.transactions for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy own_delete on public.transactions for delete to authenticated using ((select auth.uid()) = user_id);
