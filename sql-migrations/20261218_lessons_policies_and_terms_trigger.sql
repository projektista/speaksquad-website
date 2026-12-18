-- JÁ APLICADO manualmente no Supabase em 2026-12-18. Arquivo apenas de registro.
-- 1) O aluno não escreve mais direto em lessons: agendar e cancelar passam pelo servidor (client admin).
drop policy "lessons_self_insert" on public.lessons;
drop policy "lessons_student_update" on public.lessons;

-- 2) As colunas de aceite dos termos só podem ser alteradas pelo servidor.
create or replace function public.protect_terms_columns()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.role() = 'authenticated' and (
    new.terms_accepted_at  is distinct from old.terms_accepted_at  or
    new.terms_version      is distinct from old.terms_version      or
    new.terms_accepted_via is distinct from old.terms_accepted_via
  ) then
    raise exception 'As colunas de aceite dos termos só podem ser alteradas pelo servidor.';
  end if;
  return new;
end;
$$;

create trigger trg_profiles_protect_terms
before update on public.profiles
for each row execute function public.protect_terms_columns();
