# Exam Universe — 3-crore question-bank architecture

## Target and publication rule

The long-term target is **30,000,000 (3 crore) actual question records**. This is a target, not a current count or a promise that the current free hosting can serve that volume. The current repository contains only a starter question set and staged review material.

The website runtime must remain AI-free and the project budget must remain ₹0. Do not add a paid database, object store, CDN, API, subscription, or service with uncertain future charges. If a genuinely free and sustainable delivery path cannot be demonstrated, keep additional content as validated local/archive batches and do not pretend it is publicly hosted.

## Record categories

Keep these categories separate in storage, UI, reports, and counts:

- `verified_pyq`: a question transcribed from an identifiable past examination, with paper identity, year/session/set, source provenance, answer review, and confirmed republication rights.
- `official_model_paper`: a question from an official sample/model paper; never count it as a past-year question.
- `original_practice`: a newly authored practice question, clearly labelled as original practice.
- `candidate` / `needs_review`: not publishable and not part of the published-question count.

A source catalogue row, paper/PDF link, paper count, answer-key entry, candidate row, or unreviewed draft is never a question record.

## Storage layout

Use immutable, versioned batches rather than one giant JavaScript array or JSON file:

```text
data/
  manifest.json
  schema/
    question.schema.json
  batches/
    <category>/
      <exam-or-board>/
        <year-or-syllabus-version>/
          <subject>/
            batch-000001.jsonl
            batch-000002.jsonl
  indexes/
    exams.json
    subjects.json
    years.json
    chapters.json
    batch-catalog.json
  reports/
    validation/
    duplicate-review/
    rights-review/
```

Each JSONL line is one complete record conforming to `data/question.schema.json`. Batch files are immutable after approval; corrections create a new batch version and a manifest change.

## Required batch manifest fields

Every batch manifest entry should include:

- stable batch ID and schema version
- category, exam/board, class/level, year/session, subject and language
- record count and file byte size
- SHA-256 checksum
- source references and rights-review state
- transcription, answer-key, editorial and publication states
- created/reviewed/published timestamps
- superseded batch ID, where applicable

The manifest count must be computed from actual validated records, not manually entered estimates.

## Loading strategy for the website

1. Load only the small batch catalogue and exam/subject indexes on initial page load.
2. Fetch a selected batch only after the learner chooses an exam, year, subject or chapter.
3. Paginate within a batch; never render millions of records at once.
4. Keep a bounded in-memory cache and offer explicit download of selected, rights-cleared study packs.
5. Make offline packs optional and size-labelled; never silently download the whole bank.
6. Keep search indexes scoped to the selected subject/exam pack. A browser-only full-corpus search over 3 crore records is not a realistic default.
7. If static-hosting limits, repository limits, bandwidth, or browser storage make a batch impractical, split it further or defer publication. Do not add paid infrastructure.

## Validation and quality gates

For every imported batch:

1. Validate JSON/JSONL syntax and schema.
2. Validate stable unique IDs and normalized-text duplicates.
3. Check question type, options, answer index, marks and language fields.
4. Require exact exam identity, year/session/set and source URL for PYQ candidates.
5. Match answers against an official key where one exists; record deleted/withdrawn questions separately.
6. Independently review transcription, explanations, metadata and subject accuracy.
7. Record rights status. Publicly downloadable does not mean permission to republish.
8. Reject `do_not_republish` and hold `permission_required` from publication.
9. Publish only after the required reviews are complete.
10. Reconcile manifest counts against the actual batch files and retain validation reports.

## Count definitions

Publish separate totals for:

- validated records in local/staging batches
- records awaiting transcription or answer review
- records awaiting rights review
- fully reviewed and rights-cleared records
- records actually published on the website

The headline question-bank total must count only unique, publishable question records. Do not add candidate rows, paper links, PDF files, model-paper records, or duplicate variants to a PYQ total.

## Scale checkpoints

Do not assume the full 3-crore corpus can fit in GitHub Pages or any other free host. Test the actual data size, compressed size, repository growth, transfer limits, browser performance, and offline storage on small representative batches first. Increase batch sizes only when measured tests support it. If free delivery capacity is insufficient, preserve the ₹0 rule and disclose the limitation rather than silently switching to paid services.
