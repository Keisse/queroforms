create policy "respect complete diagnostic opening on reads"
on public.surveys as restrictive for select to anon, authenticated
using (
  slug <> 'diagnostico-completo-gpia'
  or now() >= timestamptz '2026-12-09 00:00:00-03'
  or coalesce((select auth.jwt())->'app_metadata'->>'role', '') = 'admin'
);

create policy "respect complete diagnostic opening on submissions"
on public.submissions as restrictive for insert to anon, authenticated
with check (
  survey_slug <> 'diagnostico-completo-gpia'
  or now() >= timestamptz '2026-12-09 00:00:00-03'
);
