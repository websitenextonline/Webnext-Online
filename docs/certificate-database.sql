-- Run once in a NEW Supabase project for WebNextOnline credentials.
begin;
create schema if not exists credential_private;
revoke all on schema credential_private from public, anon, authenticated;
create table if not exists credential_private.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
create table if not exists credential_private.certificates (
  id text primary key default ('WNO-' || to_char(current_date,'YYYY') || '-' || upper(replace(gen_random_uuid()::text,'-',''))),
  request_id uuid not null unique,
  student_name text not null check (char_length(student_name) between 1 and 100),
  father_name text not null check (char_length(father_name) between 1 and 100),
  course text not null check (char_length(course) between 1 and 140),
  course_details text not null default '' check (char_length(course_details)<=300),
  description text not null default '' check (char_length(description)<=500),
  issue_date date not null,
  signatory text not null check (char_length(signatory) between 1 and 100),
  issued_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);
alter table credential_private.admins enable row level security;
alter table credential_private.certificates enable row level security;
revoke all on all tables in schema credential_private from public, anon, authenticated;
create or replace function public.wno_is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
 select exists(select 1 from credential_private.admins where user_id=auth.uid());
$$;
create or replace function public.wno_issue(p_request uuid,p_name text,p_father text,p_course text,p_details text,p_description text,p_date date,p_signatory text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare c credential_private.certificates;
begin
 if not public.wno_is_admin() then raise exception 'Access denied' using errcode='42501'; end if;
 if p_request is null or p_date is null or nullif(btrim(p_name),'') is null or nullif(btrim(p_father),'') is null or nullif(btrim(p_course),'') is null or nullif(btrim(p_signatory),'') is null then raise exception 'Required fields missing'; end if;
 insert into credential_private.certificates(request_id,student_name,father_name,course,course_details,description,issue_date,signatory,issued_by)
 values(p_request,btrim(p_name),btrim(p_father),btrim(p_course),coalesce(p_details,''),coalesce(p_description,''),p_date,btrim(p_signatory),auth.uid())
 on conflict(request_id) do nothing returning * into c;
 if c.id is null then
  select * into c from credential_private.certificates where request_id=p_request;
  if c.issued_by is distinct from auth.uid() or c.student_name is distinct from btrim(p_name) or c.father_name is distinct from btrim(p_father) or c.course is distinct from btrim(p_course) or c.course_details is distinct from coalesce(p_details,'') or c.description is distinct from coalesce(p_description,'') or c.issue_date is distinct from p_date or c.signatory is distinct from btrim(p_signatory) then raise exception 'Request already used; start a new draft'; end if;
 end if;
 return to_jsonb(c)-'issued_by'-'request_id';
end; $$;
create or replace function public.wno_list(p_offset integer default 0) returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
 if not public.wno_is_admin() then raise exception 'Access denied' using errcode='42501'; end if;
 return coalesce((select jsonb_agg(to_jsonb(x)-'issued_by'-'request_id') from (select * from credential_private.certificates order by created_at desc,id offset greatest(p_offset,0) limit 25) x),'[]'::jsonb);
end; $$;
create or replace function public.wno_revoke(p_code text) returns boolean
language plpgsql security definer set search_path='' as $$
begin
 if not public.wno_is_admin() then raise exception 'Access denied' using errcode='42501'; end if;
 update credential_private.certificates set revoked_at=now() where id=p_code and revoked_at is null;
 return found;
end; $$;
create or replace function public.wno_verify(p_code text) returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare c credential_private.certificates;
begin
 if p_code is null or char_length(p_code)>80 or upper(btrim(p_code)) !~ '^WNO-[0-9]{4}-[A-F0-9]{32}$' then return jsonb_build_object('status','invalid'); end if;
 select * into c from credential_private.certificates where id=upper(btrim(p_code));
 if not found then return jsonb_build_object('status','invalid'); end if;
 if c.revoked_at is not null then return jsonb_build_object('status','revoked'); end if;
 return jsonb_build_object('status','valid','id',c.id,'student_name',c.student_name,'course',c.course,'issue_date',c.issue_date);
end; $$;
revoke all on function public.wno_is_admin() from public,anon,authenticated;
revoke all on function public.wno_issue(uuid,text,text,text,text,text,date,text) from public,anon,authenticated;
revoke all on function public.wno_list(integer) from public,anon,authenticated;
revoke all on function public.wno_revoke(text) from public,anon,authenticated;
revoke all on function public.wno_verify(text) from public,anon,authenticated;
grant execute on function public.wno_is_admin() to authenticated;
grant execute on function public.wno_issue(uuid,text,text,text,text,text,date,text) to authenticated;
grant execute on function public.wno_list(integer) to authenticated;
grant execute on function public.wno_revoke(text) to authenticated;
grant execute on function public.wno_verify(text) to anon,authenticated;
commit;
-- Create the admin user in Supabase Authentication > Users, disable public signups,
-- and explicitly authorize that user's UUID:
-- insert into credential_private.admins(user_id) values ('ACTUAL_AUTH_USER_UUID');
