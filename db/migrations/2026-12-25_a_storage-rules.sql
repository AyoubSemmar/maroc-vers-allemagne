-- Storage access rules. APPLIED 2026-12-25 in the Supabase SQL editor (approved by the owner).
--
-- Found 2026-12-25: "Public read" on user-documents let anyone holding the
-- public site key LIST every uploaded CV/letter, and the "allow all" rules let
-- anyone overwrite or delete article photos and profile pictures.
-- Existing links and photos keep working: the buckets themselves stay public.
begin;

drop policy if exists "Public read" on storage.objects;
create policy "Users read own files" on storage.objects
  for select to authenticated
  using (bucket_id = 'user-documents' and auth.uid()::text = (storage.foldername(name))[1]);

drop policy if exists "allow all qt2lnz_2" on storage.objects; -- article-images update
drop policy if exists "allow all qt2lnz_3" on storage.objects; -- article-images delete
drop policy if exists "allow all 1oj01fe_1" on storage.objects; -- avatars insert (signed-in rule stays)
drop policy if exists "allow all 1oj01fe_2" on storage.objects; -- avatars update (signed-in rule stays)
drop policy if exists "allow all 1oj01fe_3" on storage.objects; -- avatars delete

commit;
