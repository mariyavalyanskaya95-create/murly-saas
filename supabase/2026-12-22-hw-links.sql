-- Домашка за посиланням: учень виконує без реєстрації, учитель бачить результат
create table if not exists public.hw_links (
  id uuid primary key default gen_random_uuid(), token text not null unique, teacher_id text not null,
  title text not null, instructions text, items jsonb not null, closed boolean not null default false, created_at timestamptz not null default now()
);
create index if not exists hw_links_teacher on public.hw_links(teacher_id, created_at desc);
create table if not exists public.hw_link_answers (
  id uuid primary key default gen_random_uuid(), link_id uuid not null references public.hw_links(id) on delete cascade, teacher_id text not null,
  name text not null, key_hash text not null, answers jsonb not null, score integer not null default 0, total integer not null default 0,
  student_id uuid references public.students(id) on delete set null, created_at timestamptz not null default now(), unique (link_id, key_hash)
);
create index if not exists hw_link_answers_teacher on public.hw_link_answers(teacher_id, created_at desc);
alter table public.hw_links enable row level security;
alter table public.hw_link_answers enable row level security;
revoke all on public.hw_links, public.hw_link_answers from anon, authenticated;
grant all on public.hw_links, public.hw_link_answers to service_role;
