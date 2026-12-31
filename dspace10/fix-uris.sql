-- Puts the live address in place of the test address in every record. Run by fix-uris.sh.
\set ON_ERROR_STOP on
begin;
select count(*) as "to change" from metadatavalue where starts_with(text_value, :'old' || '/');
update metadatavalue set text_value = :'new' || substr(text_value, length(:'old') + 1) where starts_with(text_value, :'old' || '/');
select count(*) as "still on the old address" from metadatavalue where starts_with(text_value, :'old' || '/');
commit;
