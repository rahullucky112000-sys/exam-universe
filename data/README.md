# Question-bank data rules

## Record categories

- `verified_pyq`: an actual past examination question. Require the actual paper provenance, exam year, and a stable source URL. Publish only after transcription, answer, and reuse-rights checks.
- `official_model_paper`: a question from an official model/sample paper. Do not describe it as a past examination question.
- `original_practice`: newly authored practice content. Label it as original practice and never imply that it appeared in a real exam.

## Required safeguards

1. Each record has a stable unique `id`.
2. Keep exam, year, session, paper/set, subject, chapter, and topic metadata where known. Never guess missing metadata.
3. For objective questions, `answer.value` is a zero-based option index; for multiple-select it is an array of zero-based indices.
4. Keep the official answer-key URL separate from the paper URL in source metadata when applicable; add fields only through a reviewed schema change.
5. `answer_checked` means the answer was compared with a trusted key; it does not mean the paper transcription or reuse rights are fully verified.
6. `fully_verified` requires paper identity/session, faithful transcription, answer correctness, metadata, and rights clearance to be checked.
7. A record with `do_not_republish` must never be published. `permission_required` is not permission.
8. Do not count source catalogue rows, links, paper PDFs, candidate rows, or unreviewed drafts as question-bank records.

## Validation

The dependency-free validator checks required fields, category/type/status values, duplicate IDs, normalized duplicate question text, exam/year/source requirements for PYQs, and objective answer indices.

```sh
node scripts/validate-questions.mjs path/to/questions.json
node scripts/validate-questions.mjs path/to/questions.jsonl
```

Accepted JSON shapes: an array of records, or an object with a `questions` array. JSONL is one JSON record per non-empty line.

The validator is a first-pass structural check, not editorial review, factual verification, copyright clearance, or proof that a record is safe to publish.
