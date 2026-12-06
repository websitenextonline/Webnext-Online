begin;
create table credential_private.admin_invites (
 slot smallint primary key check(slot in (1,2)),
 email text not null unique check(email=lower(btrim(email)) and char_length(email)<=254),
 invited_by uuid references auth.users(id),
 expires_at timestamptz not null default now()+interval '7 days'
);
alter table credential_private.admin_invites enable row level security;
revoke all on credential_private.admin_invites from public,anon,authenticated;

create function public.wno_admin_slots() returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
 if not public.wno_is_admin() then raise exception 'Access denied' using errcode='42501'; end if;
 return (select jsonb_agg(jsonb_build_object('slot',s.slot,'email',coalesce(u.email,i.email),'state',case when a.user_id is not null then 'active' when i.email is not null and i.expires_at>now() then 'pending' else 'vacant' end,'self',coalesce(a.user_id=auth.uid(),false)) order by s.slot)
 from (values(1),(2)) s(slot) left join credential_private.admins a on a.slot=s.slot left join auth.users u on u.id=a.user_id left join credential_private.admin_invites i on i.slot=s.slot and i.expires_at>now());
end; $$;

create function public.wno_invite_admin(p_email text) returns boolean
language plpgsql security definer set search_path='' as $$
declare e text:=lower(btrim(p_email)); free_slot smallint;
begin
 perform pg_advisory_xact_lock(83928401);
 if not public.wno_is_admin() then raise exception 'Access denied' using errcode='42501'; end if;
 if e is null or char_length(e)>254 or e !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then raise exception 'Invalid email'; end if;
 if exists(select 1 from credential_private.admins a join auth.users u on u.id=a.user_id where lower(u.email)=e) then raise exception 'Already an administrator'; end if;
 delete from credential_private.admin_invites where expires_at<=now();
 if exists(select 1 from credential_private.admin_invites where email=e) then raise exception 'Invitation already pending'; end if;
 select s.slot into free_slot from (values(1),(2)) s(slot) where not exists(select 1 from credential_private.admins a where a.slot=s.slot) and not exists(select 1 from credential_private.admin_invites i where i.slot=s.slot) order by s.slot limit 1;
 if free_slot is null then raise exception 'Both administrator slots are occupied or reserved'; end if;
 insert into credential_private.admin_invites(slot,email,invited_by) values(free_slot,e,auth.uid());
 return true;
end; $$;

create function public.wno_claim_admin() returns boolean
language plpgsql security definer set search_path='' as $$
declare e text; inv credential_private.admin_invites;
begin
 perform pg_advisory_xact_lock(83928401);
 if auth.uid() is null then return false; end if;
 if public.wno_is_admin() then return true; end if;
 select lower(email) into e from auth.users where id=auth.uid() and email_confirmed_at is not null;
 if e is null then return false; end if;
 select * into inv from credential_private.admin_invites where email=e and expires_at>now();
 if not found then return false; end if;
 if exists(select 1 from credential_private.admins where slot=inv.slot) then return false; end if;
 insert into credential_private.admins(user_id,slot) values(auth.uid(),inv.slot);
 delete from credential_private.admin_invites where slot=inv.slot;
 return true;
end; $$;

create function public.wno_remove_admin(p_slot integer) returns boolean
language plpgsql security definer set search_path='' as $$
declare target uuid;
begin
 perform pg_advisory_xact_lock(83928401);
 if not public.wno_is_admin() then raise exception 'Access denied' using errcode='42501'; end if;
 if p_slot not in (1,2) or p_slot is null then raise exception 'Invalid slot'; end if;
 select user_id into target from credential_private.admins where slot=p_slot;
 if target is not null then
  if target=auth.uid() then raise exception 'You cannot remove your own access'; end if;
  if (select count(*) from credential_private.admins)<=1 then raise exception 'Last administrator cannot be removed'; end if;
  delete from credential_private.admins where slot=p_slot;
  return true;
 end if;
 delete from credential_private.admin_invites where slot=p_slot;
 return found;
end; $$;
revoke all on function public.wno_admin_slots() from public,anon,authenticated;
revoke all on function public.wno_invite_admin(text) from public,anon,authenticated;
revoke all on function public.wno_claim_admin() from public,anon,authenticated;
revoke all on function public.wno_remove_admin(integer) from public,anon,authenticated;
grant execute on function public.wno_admin_slots(),public.wno_invite_admin(text),public.wno_claim_admin(),public.wno_remove_admin(integer) to authenticated;
commit;