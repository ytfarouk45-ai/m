-- Remplacez admin@exemple.com ci-dessous par votre e-mail.
create function is_admin() returns boolean language sql stable as
$$ select coalesce(auth.jwt()->>'email','') = 'admin@exemple.com' $$;

create table content(id text primary key check (id in ('live','draft','backup')), data jsonb not null);
alter table content enable row level security;
create policy read_live on content for select using (id='live' or is_admin());
create policy admin_all on content for all using (is_admin()) with check (is_admin());

create table events(id bigint generated always as identity primary key,
  kind text not null check (kind in ('visit','click')), label text check (length(label)<=80),
  visitor text check (length(visitor)<=40), created_at timestamptz not null default now());
alter table events enable row level security;
create policy add_event on events for insert with check (true);
create policy read_events on events for select using (is_admin());

create function stats(days int) returns json language sql stable as $$
with e as (select * from events where created_at > now() - make_interval(days => days))
select json_build_object(
 'visits',(select count(*) from e where kind='visit'),
 'unique',(select count(distinct visitor) from e where kind='visit'),
 'clicks',(select count(*) from e where kind='click'),
 'top',(select coalesce(json_agg(t),'[]') from (select label,count(*) n from e where kind='click' group by label order by n desc limit 15) t),
 'daily',(select coalesce(json_agg(d),'[]') from (select created_at::date as day,count(*) n from e where kind='visit' group by 1 order by 1 desc) d))
$$;

insert into storage.buckets(id,name,public) values('media','media',true);
create policy media_admin on storage.objects for insert with check (bucket_id='media' and is_admin());
