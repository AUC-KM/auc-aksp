# Harvest and clean-up scripts

Run everything on the PC that hosts the local AKSP. The scripts expect this repository in `D:/AKSP`. Results go to `reports/`, `work/` and `migration/saf/`, which git ignores.

## Rules

- Keep records about Africa, from 1990 on, in an AU working language or Swahili, with at least one AKSP subject.
- Give an AU subject only when the title is about the AU.
- **Source must open the actual PDF.** Open each PDF before saving its address. If there is none, keep the page link and list the record.
- Look, then trial-run, then apply. Save the old values first, and compare every record afterwards.
- Follow each site's `robots.txt`, at most one request a second per site. Never contact these by script: `au.int` and its subdomains, `unesdoc.unesco.org`.
- Never commit passwords, records, reports or PDFs.

## Old AKB database

| Script | What it does |
|---|---|
| `export_legacy.py` | exports one old collection to a file |
| `inventory_legacy.py` | counts and rates every old collection |
| `dump_unesco.py`, `dump_fao_imf.py`, `dump_worldbank.py` | clean one source and write an import package |

Run a cleaning script through its `run_*.sh` file in the `python:3.12-slim` container, for example:

`docker run --rm -v D:/AKSP:/a python:3.12-slim bash /a/harvest/run_dump_worldbank.sh`

Import with `/dspace/bin/dspace import -a -e ADMIN -s /saf/PACKAGE -m /saf/PACKAGE.map`, about 1,000 records at a time. After each batch the database and search counts must match.

## PDF links (`pdf_links/`)

Input: `work/pdf-links/all.jsonl`, one line per record with its handle, id, collection and links.

1. Find and open the PDFs: `acbf.py`, `others.py`, `fao.py` then `fao_retry.py`, and for the World Bank `wb_api.py`, `wb_title.py`, `wb_verify.py`.
2. `apply.py NAME` writes the before, after and no-PDF files to `reports/pdf-links/`.
3. `import.sh NAME` is a trial run. `import.sh NAME go` changes the records. For more than 1,000 records use `chunks.sh NAME`, because DSpace refuses larger files.
4. `verify.py` compares every record with the plan.

To undo, bulk-import the `NAME-before.csv` file.

## Covers (`covers/`)

`make.py LIST` saves page 1 of each PDF as a 300 px JPEG. The PDF itself is never kept. `add.sh NAME` puts the covers in the THUMBNAIL bundle. To undo, use the `undo_covers-NAME_1` folder that DSpace writes beside the package.

## Checks

- `dspace10/clean_check.py`: finds missing fields, untidy text, duplicates and dead links; changes nothing.
- `dspace10/test_platform.py` and `dspace10/test_functions.py`: test the running site and remove their own test records.
