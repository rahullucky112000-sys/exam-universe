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

## BPSC Set-I final-key cross-check
- Compared all 38 BPSC records against the official BPSC final answer key for the 4 January 2025 70th CCE re-examination, Set-I.
- Result: 38/38 stored answer letters match the official key; 0 mismatches.
- The current 38-record subset covers Q1–4, Q6–8, Q11–12, Q14–20 and Q22–43. Q9, Q10 and Q21 are missing from this subset. Q5 and Q13 are officially deleted and are not included as normal questions.
- This is answer-key matching only; question text, option order, explanations and reuse rights remain to be checked.

## CTET August 2023 Paper I Set-A final-key cross-check
- Official CBSE final answer key: https://www.cbse.gov.in/cbsenew/documents/P1AUGKEY.PDF . The PDF identifies CTET August 2023, exam date 20 August 2023, Paper I Set A.
- Compared all 19 stored CTET records (Q1–Q19) to the official Set-A key. Result: 19/19 answer indexes match; 0 mismatches; no gaps within Q1–Q19.
- The key comparison does not establish the accuracy of third-party question transcription, bilingual wording, explanations or reuse permission. Full-paper transcription audit and rights review remain open.
