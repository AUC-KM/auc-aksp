"""Exports one collection of the old AKB database (the local copy in the container aksp-legacy) to JSON lines:
one record per line with uuid, handle and md, the list of [field, value]
(without dc.description.provenance, which holds staff names and emails). Reads only.
Usage: docker start aksp-legacy; python harvest/export_legacy.py AKB/209811 work/dump-unesco/unesco.jsonl"""
import os, re, subprocess, sys

SQL = """copy (select json_build_object('uuid', i.uuid, 'handle', h.handle, 'md', (
  select coalesce(json_agg(json_build_array(s.short_id || '.' || f.element || coalesce('.' || nullif(f.qualifier, ''), ''), m.text_value)
         order by s.short_id || '.' || f.element || coalesce('.' || nullif(f.qualifier, ''), ''), m.place), '[]')
  from metadatavalue m join metadatafieldregistry f using (metadata_field_id) join metadataschemaregistry s using (metadata_schema_id)
  where m.dspace_object_id = i.uuid and not (f.element = 'description' and coalesce(f.qualifier, '') = 'provenance')))
from item i join handle h on h.resource_id = i.uuid join handle c on c.resource_id = i.owning_collection
where c.handle = '%s' and i.in_archive and not i.withdrawn order by split_part(h.handle, '/', 2)::int) to stdout with (format csv, quote E'\\x01', delimiter E'\\x02')"""


def export(handle, path):
    if not re.fullmatch(r'AKB/\d+', handle): sys.exit('not an old AKB handle: ' + handle)
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with open(path + '.part', 'wb') as f:
        subprocess.run(['docker', 'exec', '-i', 'aksp-legacy', 'psql', '-U', 'dspace', '-d', 'legacy', '-v', 'ON_ERROR_STOP=1', '-qc', SQL % handle], stdout=f, check=True)
    os.replace(path + '.part', path)
    return sum(1 for _ in open(path, 'rb'))


if __name__ == '__main__': print(export(sys.argv[1], sys.argv[2]), 'records')
