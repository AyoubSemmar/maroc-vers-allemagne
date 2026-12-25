-- NOT APPLIED YET. Run only AFTER the release that opens files with signed
-- links (getDocumentUrl in lib/documents.ts) is live: until then the old site
-- code still opens uploads through their public address.
update storage.buckets set public = false where id = 'user-documents';
