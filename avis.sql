-- A exécuter une seule fois dans Supabase > SQL Editor (après supabase.sql)
create table reviews(id bigint generated always as identity primary key,
  name text not null check (length(name) between 1 and 40),
  message text not null check (length(message) between 1 and 400),
  rating int not null check (rating between 1 and 5),
  approved boolean not null default false,
  created_at timestamptz not null default now());
alter table reviews enable row level security;
create policy add_review on reviews for insert with check (approved = false);
create policy read_reviews on reviews for select using (approved or is_admin());
create policy edit_reviews on reviews for update using (is_admin()) with check (is_admin());
create policy delete_reviews on reviews for delete using (is_admin());
