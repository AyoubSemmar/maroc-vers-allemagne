-- APPLIED 2026-12-25, after the release that opens files with signed
-- links (getDocumentUrl in lib/documents.ts) went live. Before that the old site
-- code still opened uploads through their public address.
update storage.buckets set public = false where id = 'user-documents';
