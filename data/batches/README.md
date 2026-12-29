# Question batch import and manifest workflow

## Mandatory project sequence

Follow this order without starting early batch imports:

1. **Collection first:** gather candidate question files and records into a separate staging/collection area until the full target of 30,000,000 actual question records has been collected. Preserve source provenance and licence evidence as records are collected. A dataset's advertised size, source-catalogue row, paper link or un-downloaded file is not a collected question.
2. **Testing second:** after the collection target is reached, run structural/schema validation, duplicate detection, source/licence audits, answer-key checks and editorial review across the collected corpus. Report actual counts and unresolved/held records honestly.
3. **Batch import third:** only after testing, import approved records into `data/batches/` in controlled, immutable batches. Rejected, rights-held or unverified records must not be published.

Do not import batches during the collection phase. The batch scripts and directory below define the later import process; they are not permission to skip the collection-first sequence.

This folder is the canonical location for **approved, immutable JSONL batches**. Candidate datasets and paper/source catalogues stay outside it until their licence, provenance, schema, answer quality, and deduplication have been reviewed.

## Directory convention

```text
data/batches/
  original_practice/
    bihar-board-class-12/
      2027/
        physics/
          batch-000001.jsonl
  official_model_paper/
    bseb-class-12/
      2027/
        chemistry/
          batch-000001.jsonl
  verified_pyq/
    ctet/
      2023-august-paper-1-set-a/
        child-development/
          batch-000001.jsonl
```

Each non-empty line is exactly one question object matching `question.schema.json`. Do not edit a released batch in place; corrections require a new version/batch and a manifest rebuild.

## Before placing a file here

1. Confirm the source is lawful to reuse. A public download link is not a republication licence.
2. Preserve exact source URL, paper identity, year/session/set, original language, licence and attribution.
3. Keep PYQ, official model-paper and original-practice categories separate.
4. Check transcription against the paper and answer against an official key where available.
5. Run `node scripts/validate-questions.mjs path/to/batch.jsonl`.
6. Check for duplicates against existing batches and record the review outcome.
7. Only approved records should carry `reviewStatus: "published"`; only rights-cleared records can enter the published-eligible count.

## Rebuild the manifest

Run from the repository root:

```sh
node scripts/build-question-manifest.mjs
```

Optional paths:

```sh
node scripts/build-question-manifest.mjs data/batches data/manifest.json
```

The dependency-free script scans JSONL files, computes each file's SHA-256 and byte size, counts actual parsed records, and separates published-eligible, review, rights-hold, rejected and invalid records. It never counts source catalogue rows or paper links.

**Important:** the generated `publishedEligibleRecords` is an automated gate/count, not proof of factual correctness or legal advice. Human editorial and rights review remains mandatory. Keep legacy website question counts separately reconciled until they have been migrated into this batch structure; do not add them to this manifest by guesswork.

## ₹0 / AI-free safeguards

The workflow uses Node.js built-in modules only. It makes no network calls, uses no AI, and requires no paid API, account, database, storage or subscription. The 3-crore target remains a long-term goal; do not promise that free static hosting can serve that volume without measured capacity tests.
