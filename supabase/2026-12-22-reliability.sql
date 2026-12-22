-- Закритий бакет для копій бази
insert into storage.buckets (id, name, public) values ('backups','backups',false) on conflict (id) do nothing;

-- Журнал помилок: одна й та сама не частіше ніж раз на 6 годин, до 10 повідомлень на добу
create table if not exists public.error_log (
  hash text primary key, message text not null, path text, place text,
  count integer not null default 1, first_at timestamptz not null default now(), last_at timestamptz not null default now(), alerted_at timestamptz
);
alter table public.error_log enable row level security;
create or replace function public.note_error(p_hash text, p_message text, p_path text, p_place text)
returns boolean language plpgsql set search_path = public as $$
declare a timestamptz;
begin
  insert into error_log(hash,message,path,place) values (p_hash,p_message,p_path,p_place)
  on conflict (hash) do update set count = error_log.count + 1, last_at = now()
  returning alerted_at into a;
  if a is not null and a > now() - interval '6 hours' then return false; end if;
  if (select count(*) from error_log where alerted_at > now() - interval '24 hours') >= 10 then return false; end if;
  update error_log set alerted_at = now() where hash = p_hash;
  return true;
end $$;
revoke execute on function public.note_error(text,text,text,text) from public, anon, authenticated;
grant execute on function public.note_error(text,text,text,text) to service_role;

-- Ці функції викликає лише сервер
revoke execute on function public.add_xp(text,text,integer,text) from public, anon, authenticated;
grant execute on function public.add_xp(text,text,integer,text) to service_role;
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname in ('board_merge') loop
    execute format('revoke execute on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end loop;
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname in ('board_merge','add_coins') loop
    execute format('alter function %s set search_path = public', f);
  end loop;
end $$;
