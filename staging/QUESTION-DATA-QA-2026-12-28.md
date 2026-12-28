# Question Data QA Snapshot — 28 December 2026

## Scope
Static validation of the two existing JavaScript question arrays in the staging branch:
- `pyq-data.js`
- `competitive-pyq-data.js`

This is a structural check only. It does not independently verify historical exam provenance, question wording against original PDFs, answer correctness, or republication rights.

## Counts
| File | Records | Unique IDs | Question text fields | Answer-index fields |
|---|---:|---:|---:|---:|
| `pyq-data.js` | 9 | 9 | 9 | 9 |
| `competitive-pyq-data.js` | 57 | 57 | 57 | 57 |
| **Total** | **66** | **66** | **66** | **66** |

Competitive bank split by ID prefix:
- CTET August 2023 Paper I Set A: 19 records.
- BPSC 70th CCE Re-exam 2025 Series I: 38 records.

## Checks passed
- All 66 record IDs are unique within the two files.
- All 66 records have a question text field.
- All 66 records have an answerIndex field.
- All 66 answer indexes are non-negative and fall within their corresponding options array.
- No duplicate question texts were found after whitespace normalization and basic punctuation removal within the two files.

## Not checked / still required
- Match every question text character-for-character against the primary official paper PDF.
- Verify every answer against the exact sitting, paper, booklet series and official final answer key.
- Preserve deleted-question status and any answer-key revisions.
- Confirm source-specific permission to republish the question text. An official answer-key match does not grant copyright permission.
- Validate language variants and OCR/transcription quality.
- Expert review for subject-specific explanations.

## Count policy
These 66 records are existing candidate/review records, not 66 newly imported bulk-dataset rows. The wider project manifest tracks 186 records across legal QA, original practice, candidate PYQ and competitive transcription categories. Strict fully verified count remains 0; bulk-dataset imports remain 0.
