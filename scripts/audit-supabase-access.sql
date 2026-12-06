-- Read-only inventory for the Supabase SQL editor.
begin read only;

with expected(name) as (
  values ('ornek_profiles'), ('ornek_state'), ('ornek_privacy_events')
)
select expected.name as table_name,
       pg_class.oid is not null as table_exists,
       pg_class.relrowsecurity as rls_enabled,
       pg_class.relforcerowsecurity as rls_forced
from expected
left join pg_namespace on pg_namespace.nspname = 'public'
left join pg_class on pg_class.relnamespace = pg_namespace.oid
  and pg_class.relname = expected.name and pg_class.relkind in ('r', 'p')
order by expected.name;

select tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('ornek_profiles', 'ornek_state', 'ornek_privacy_events')
order by tablename, policyname;

select table_name, grantee, privilege_type
from information_schema.table_privileges
where table_schema = 'public'
  and table_name in ('ornek_profiles', 'ornek_state', 'ornek_privacy_events')
  and grantee in ('anon', 'authenticated', 'PUBLIC')
order by table_name, grantee, privilege_type;

rollback;
