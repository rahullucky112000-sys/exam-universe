# Bihar Recruitment PYQ Source Matrix — Staging Only

This matrix records source discovery, not imported-question totals. Official PDFs must be checked individually for exact exam, year, paper/set/shift, completeness, answer key and reuse rights.

## 1. Bihar Public Service Commission (BPSC)
- Official question-booklet hub: https://bpsc.bihar.gov.in/question-booklets/
- Official sample booklet discovered: 2023 General Studies, booklet series A, 150 questions: https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/NB-2023-09-30-01-1-1.pdf
- The official hub is the primary source for CCE and recruitment booklets. A December 2026 source audit reports recent CCE Prelims/Mains papers including 71st cycle (2025–26) and older 64th–70th cycles, plus other recruitments such as Headmaster 2024. Use the BPSC portal and each booklet's own notice/file metadata as final authority. Source discovery: https://biharexam.in/previous-year-papers/ (lines 67–73 of its page). Enumerate each exam/advertisement, paper, subject, class level, date and set.
- Third-party discovery index reports a large BPSC archive (561 papers across 56 exams), including CCE, TRE 1.0/2.0/3.0 and other recruitments. This is an index claim only; do not count these as collected records. Verify every linked PDF on bpsc.bihar.gov.in: https://zidprep.com/previous-year-papers/
- TRE 3.0 2024 discovery sample lists separate subject booklets across Classes 1–5, 6–8, 9–10 and 11–12. The third-party notice is a discovery aid, not a source of truth: https://linkingsky.com/Docs/BIHAR-PUBLIC-SERVICE-COMMISSION-%28BPSC%29-Update-71.pdf
- Existing project dataset had 38 BPSC 70th CCE Re-exam 2025 Series I records. Keep them staged; re-audit each against the re-exam's own final answer key and source, not the original 13-Dec-2024 70th CCE key.

## 2. Bihar Staff Selection Commission (BSSC)
- Official portal: https://bssc.bihar.gov.in/
- A December 2026 source audit reports 19 official BSSC files from 2016–2026, including Office Attendant (2024–26), Welfare Organiser/LDC and Field Assistant (2025), Graduate Assistant Teacher and Junior Engineer (2016). Some 2026 files are one-page answer keys, not question booklets. Inter Level and Graduate Level combined-exam papers were not found as official releases in this audit. Source discovery/index: https://previousyearquestions.app/bssc/ ; overview: https://biharexam.in/previous-year-papers/ . Verify each PDF directly on bssc.bihar.gov.in.
- Search official notices, question paper and answer-key sections by advertisement and exam cycle.
- Do not label coaching-site recall sets as official papers. Capture only original official files or record memory-based status explicitly.

## 3. Central Selection Board of Constable (CSBC)
- Official portal: https://csbc.bihar.gov.in/
- No permanent central archive; inspect each recruitment notice page. A December 2026 audit reports official Constable 2025 question papers for six exam dates: 16, 20, 23, 27, 30 July and 3 August 2025. Older 2012, 2014, 2017, 2021 and 1 October 2023 papers circulating on coaching sites are memory-based, not official. Source discovery: https://biharexam.in/previous-year-papers/ . Verify each notice/PDF at csbc.bihar.gov.in.
- Search each recruitment notice/cycle for question booklet and answer-key releases.
- For each paper, record exam date/shift, booklet/set and whether the PDF is official. Do not merge memory-based compilations with official papers.

## 4. Bihar Police Subordinate Services Commission (BPSSC)
- Official portal: https://bpssc.bihar.gov.in/
- No official previous-paper archive was found in the December 2026 source audit. Available SI papers circulate through coaching sites and may be memory-based; do not label them official PYQs. Source discovery: https://biharexam.in/previous-year-papers/ . Keep any such records in a separate memory-based dataset and identify the compiler/source.
- Search notices and recruitment-cycle pages for publicly released booklets/keys.
- Where no official paper is publicly released, keep third-party recalled questions separate and clearly marked.

## 5. Ingestion and review rules
- Download only publicly accessible files; never bypass login, DRM, candidate-only access or rate limits.
- Record source URL, publisher, advertisement number, exam date, paper/set/shift, language, page count, extraction status, duplicate fingerprint, answer-key source, reuse basis and review status.
- Keep question text unpublished where the copyright/reuse basis is unclear; source links and bibliographic metadata can remain in the research inventory.
- No source-index total, PDF count or claimed archive size is an imported-question count.
- All processing must use ₹0 tools and services; no paid OCR, paid datasets, subscriptions or paid APIs.

## Status
- BPSC: official hub and sample 2023 booklet verified; recent CCE 64th–71st cycles and multiple recruitment papers identified for enumeration; TRE 1.0/2.0/3.0 index reports 150 booklets (third-party index, official-hosted PDF links); full per-PDF inventory pending.
- BSSC: official portal identified; 19 official files reported by source audit (2016–2026), per-PDF validation pending; combined Inter/Graduate Level papers not found officially.
- CSBC: official portal identified; 2025 Constable papers for six dates reported as official; no permanent central archive.
- BPSSC: official portal identified; no official PYQ archive found; circulated papers must be treated as memory-based unless an official source is located.
- No new Bihar recruitment question records are imported by this matrix.


## Bihar paper-level corrections and official evidence — 28 December 2026

### BPSC 70th and 71st CCE: distinguish exam sittings and answer-key cycles
- Official BPSC question-booklet hub: https://bpsc.bihar.gov.in/question-booklets/
- Official 70th CCE (Preliminary) final answer key for the original sitting dated 13 December 2024: https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Archive/NB-2025-01-17-02.pdf . It explicitly identifies the 70th Integrated CCE, exam date 13-12-2024, final key, booklet sets E/F/G/H. Do not apply this key to the 4 January 2025 re-exam sitting.
- Official 71st CCE (Preliminary) final answer key for 13 September 2025: https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/31-10-25-3-Final-Answer-Key-71st-CCE-Pre_BPSC-20251031-bmkwic.pdf . It contains sets E/F/G/H and explicit deleted-question remarks. Keep deleted questions and reasons in the audit trail; do not score them as ordinary answered questions.
- Third-party indexes link to official BPSC-hosted question-booklet PDFs for the 67th re-exam, 68th, 69th, 70th and 71st cycles, but the index itself is not a question source. Resolve every PDF on the BPSC domain and pair with the exact sitting's final key before import. BPSC question papers are not assumed to be freely republishable merely because PDFs are public; preserve official links and metadata unless a clear reuse permission is documented.
- Existing 38 records in `competitive-pyq-data.js` are labelled BPSC 70th CCE Re-exam 2025 Series I. Keep the separate 4 January 2025 sitting identity; do not cross-match with the 13 December 2024 key. Re-audit every item against its own exact booklet and the correct official key.

### BSEB: official model paper is not a historical paper archive
- Official BSEB model-paper routes: https://biharboardonline.com/modelpapermatric.html and https://biharboardonline.com/modelpaperinter.html
- Current source audit did not establish a permanent official BSEB historical PYQ archive. A current independent source review reports that official BSEB website provides model papers, while papers advertised elsewhere as prior-year papers are aggregator-hosted and not linked as official BSEB releases. Treat these copies as unverified unless the original official paper provenance is established.
- Store BSEB official model papers under `official_model_paper`; store verified historical papers under `verified_pyq` only after primary-source confirmation. Original Exam Universe practice stays under `original_practice`.

### CSBC Constable 2025: six exam-date records, not one generic paper
- Official recruitment page: https://csbc.bihar.gov.in/advertisement-by-group-details/29 (Advt. 01/2025).
- The official recruitment page identifies Bihar Police Constable, Advt. 01/2025, 19,838 vacancies. The source audit identifies six official question-paper dates for this cycle: 16, 20, 23, 27, 30 July and 3 August 2025. Capture each paper separately with its exact exam date, booklet/set and source PDF. Do not assume there is a single combined paper file.
- The official portal's recruitment page and notices are the source of truth; third-party compilations are discovery aids only. Older circulating Constable papers are memory-based unless an official paper is located.

### Status update
- BPSC: official final-key PDFs for 70th original sitting and 71st CCE confirmed; exact 70th re-exam key matching remains a separate task.
- BSEB annual Matric/Intermediate model-paper sources confirmed; no permanent official annual historical-paper archive established. One distinct BSEB Free Coaching JEE entrance question booklet (Dec 2025) is available; it is a coaching admission test, not a board annual paper.
- CSBC: official Advt. 01/2025 page and six paper-date leads recorded; individual PDFs still require per-file validation and rights review.
- No new question records imported by this source audit. Answer-key entries, exam dates and source-page links are not question records.

### BPSC 70th CCE Re-exam Set-I — existing 38-record coverage check
- Official final-key PDF: https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/NB-2025-01-17-03.pdf . It explicitly labels the 4 January 2025 re-examination and Set-I/II/III/IV (Sets I–L).
- The 38 records in `competitive-pyq-data.js` map to Set-I question numbers 1–4, 6–8, 11–12 and 14–20, 22–43. A direct answer-letter comparison against the official Set-I final key found 0 answer mismatches across these 38 records.
- Coverage gaps in the first 43 question numbers: Q9, Q10 and Q21 are not in the current data file. Q5 and Q13 are officially marked Deleted and are correctly not represented as normal answerable question records. This is a partial transcription batch, not a complete paper.
- The answer-key comparison validates only the stored answer option against the official final key. It does not validate third-party question wording, option order, explanation quality or reuse rights. Do not upgrade the records to fully verified PYQ until the original booklet text and lawful reuse basis are resolved.


### BPSC official question-booklet archive — additional direct lead, 28 December 2026
- BPSC's own FAQ explicitly states that previous-year question PDFs for examinations conducted by the Commission are available from the website's Examination menu: https://bpsc.bihar.gov.in/faqs/ . The Candidate Corner separately exposes a Question Papers section: https://bpsc.bihar.gov.in/candidate-corner/ .
- One direct official booklet PDF was located: General Studies — Paper I, Series F, booklet code `06/EFC/M-2025-01(E)`, serial 2900238, 100 MCQs, 32 printed pages, English/Hindi: https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/General-Studies-Paper-I-1.pdf
- The inspected booklet text does not state the examination date or advertisement number. Keep it in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv` as an identity-pending source lead; do not assign a specific exam/year from the code alone and do not merge it into the existing 70th/71st CCE data.
- Rights review remains required before republishing question text. No question text imported by this source audit.

### BPSC official booklet hub and new 2025 direct PDF lead — 29 December 2026
- The official BPSC Question Booklets page is linked from the Examination menu, but its public HTML currently renders the PDF selector/table through a TablePress widget that the text reader cannot enumerate. The official FAQ confirms that prior-year question PDFs are available under Examination → Question Booklets. Sources: https://bpsc.bihar.gov.in/question-booklets/ and https://bpsc.bihar.gov.in/faqs/.
- New direct official PDF lead: General Knowledge booklet series `16/A/PT-2025`, serial 6024315, 150 questions, 48 printed pages: https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/General-Knowledge-2.pdf. The accessible PDF snippet does not conclusively identify the advertisement/exam sitting; it is added as identity-pending, not assigned to 70th/71st CCE or another exam without full-cover verification.
- The earlier General Studies Paper I booklet lead (series F, code 06/EFC/M-2025-01(E), 100 questions) remains separately quarantined pending exam identity. Neither booklet's public hosting establishes republication permission.

### CSBC Constable Advt. 01/2025 — exam-date inventory correction
- The official 12 June 2025 notice confirms six separate single-shift written-exam dates: 16 July, 20 July, 23 July, 27 July, 30 July and 3 August 2025. Each date had its own e-admit-card download window. Source: https://csbc.bihar.gov.in/Advt/Notice%20-%2012-06-2025.pdf.
- This notice establishes six exam sittings, not six publicly downloadable question-paper PDFs. The official homepage/news archive exposes recruitment notices, results and candidate-specific examination-detail/e-admit-card links; no public permanent paper-PDF link was confirmed in this pass. Keep six date-specific paper slots as discovery tasks, but mark each PDF as not located until an official public PDF is actually found. Do not label memory-based/third-party scans as official.
- The notice also says the written test was Matric-level and 100 objective questions; this is exam-pattern metadata only, not a question import.

### BPSSC public paper access — status tightened
- BPSSC official portal: https://bpssc.bihar.gov.in/. Search-indexed official notices confirm SI recruitment cycles and exam dates, but this pass did not locate a public permanent question-booklet archive or official question-paper PDF. Candidate centre lists, admit-card notices and result notices are not question papers. Keep circulated SI sets out of verified PYQ until primary-source booklet provenance is found.

### BSEB actual vs model paper evidence — additional separation
- The previously catalogued Class X Secondary School Examination 2025 Arabic (SIL), subject code 107, Set-II PDF (https://biharboardonline.com/files/107-ARABIC%20%28SIL%29.pdf) was opened and inspected. It is a handwritten candidate answer/response script with answer-booklet pages, not a clean question booklet. Reclassify it as an answer-script artifact and exclude it from actual PYQ/question-paper counts.
- Additional search hits from the same domain include files explicitly headed `MODEL QUESTION` (e.g. Intermediate 2025 Prakrit and Music, Secondary 2025 Dance) and must remain in the official-model dataset, not verified PYQ. A 2025 Science PDF result appears to contain a handwritten candidate response/marked script rather than a clean question paper; quarantine it and do not import. Examples: https://biharboardonline.com/files/110_210_310_506_Prakrit.pdf and https://biharboardonline.com/files/326_Music.pdf.
- A separate BSEB Free Coaching Programme JEE entrance Question Booklet-X, December 2025, is publicly hosted on the official coaching subdomain: https://coaching.biharboardonline.com/FILE/JEE%20Previous%20Paper%202026-2028.pdf. Cover identifies Class 11, Set A, booklet code 3333-X, serial 3333-003461, 100 MCQs across Physics/Chemistry/Mathematics/Mental Ability, 3-hour exam, 52 pages. It is a real BSEB-administered coaching-admission paper, not an annual Matric/Intermediate board exam. The scan contains handwritten answer ticks/annotations; treat answers as unverified and keep source scan for review. The booklet states COPYRIGHT RESERVED; rights review is mandatory before reproducing question text.

### Additional BPSC direct official booklet links — 29 December 2026
- Head Master Competitive Examination booklet, code `26/HM/M-2023`, Series A, 150 questions, three parts (Language 1–30, General Studies 31–70, Head Master 71–150): https://bpsc.bihar.gov.in/wp-content/uploads/2025/01/NB-2023-12-08-02.pdf. Keep distinct from Head Teacher Advt. 25/2024 (29 June 2024) and Head Master Advt. 26/2024 (28 June 2024) answer-key notices; verify exact advertisement/date on the complete booklet before mapping a key.
- 68th CCE Main descriptive papers now have two direct official PDF leads: General Studies-I, code `03/FH/CC/M-2023-02`: https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/General-Studies-I-1.pdf; General Studies-II, code `03/FH/CC/M-2023-03`: https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/General-Studies-II-1.pdf. Keep these as Mains papers, separate from Prelims, and retain GS-I/GS-II independently.
- These direct links are now in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`. They are source leads only; full cover, date, page count, answer-key mapping and reuse rights still require verification. No question text imported.
- Follow-up PDF inspection confirms the Head Master booklet itself contains 48 printed pages. A full-text search found no explicit “Examination Date” field in the booklet, so the date remains unassigned; do not infer it from upload date or answer-key notices. Official PDF text also confirms 150 questions, series A and code 26/HM/M-2023.
- The 68th CCE Main GS-I and GS-II PDFs are confirmed as separate descriptive papers (3 hours, 300 marks each). Their exact codes are 03/FH/CC/M-2023-02 and 03/FH/CC/M-2023-03. No page or question totals are inferred from snippets.


### BPSC direct 2024 teacher booklets and CSBC portal re-check — 29 December 2026
- Head Teacher Advt. 25/2024: official BPSC booklet URL https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/NB-2024-07-02-01.pdf . Cover identifies code 06/HT/M-2024, Series E, exam date 29-06-2024, General Studies and D.El.Ed., 150 questions and 48 printed pages. Paper parts: GS Q1–75; D.El.Ed. Q76–150. Rights review required; no question text imported.
- Head Master Advt. 26/2024: contemporaneous reporting links the official BPSC legacy-domain booklet https://www.bpsc.bih.nic.in/Notices/NB-2024-07-02-02.pdf and identifies the 28-06-2024 examination. The legacy PDF endpoint could not be independently fetched in this pass; keep as an official-release lead, not a fully inspected booklet. A third-party transcript is not substituted for the official PDF. Rights review required.
- Keep the Head Master 2024 paper separate from the unrelated 2023 Head Master booklet code 26/HM/M-2023 and from Head Teacher 2024.
- BPSC official Question Booklets HTML still exposes a TablePress placeholder rather than enumerable PDF links in text extraction. Its FAQ confirms the archive location, but the full archive is not yet enumerated.
- CSBC new-domain root https://csbc-bih.bihar.gov.in could not be fetched by the current web reader. Official legacy CSBC search results expose OMR instructions/specimen answer sheets, including the Constable 2025 specimen OMR for 100 questions; these are not question booklets and must not be counted as PYQ papers. The six Constable Advt. 01/2025 exam dates remain six sittings, not six confirmed public paper PDFs.
- No new question text imported; no rights clearance established.


### BSSC official question-booklet archive discovery — 29 December 2026
- BSSC Notice Board: https://bssc.bihar.gov.in/NoticeBoard.htm. The official 29-10-2016 notice states that the Junior Engineer Examination 2011 (Advt. 0411) was held on 25-09-2016 and that three test booklets were uploaded on 29-10-2016: General Studies (NEG21, booklet serial 312578), Engineering paper VIC22 (serial 108418) and Mechanical Engineering CEM23 (serial 203218).
- Direct official booklets:
  - General Knowledge / General Studies: https://bssc.bihar.gov.in/Advertisement/JE-0411-QB-GK-GS.pdf — cover confirms Test Booklet-2016, 100 questions, 20 pages, booklet serial 312578.
  - Civil Engineering: https://bssc.bihar.gov.in/Advertisement/JE-0411-QB-Civil.pdf — cover confirms Civil Engineering, 100 questions, 16 pages, serial 108418. The BSSC upload notice labels VIC22 as Industrial Engineering while this PDF cover says Civil Engineering; preserve this source discrepancy for manual reconciliation and do not silently normalize.
  - Mechanical Engineering: https://bssc.bihar.gov.in/Advertisement/JE-0411-QB-Mechanical.pdf — official notice maps CEM23 / serial 203218 to Mechanical Engineering; complete cover metadata still pending.
- These are actual BSSC question-booklet source leads, not model papers. Exact question text remains unpublished pending rights review. No questions imported.
- BSSC also exposes official 2018 answer-key PDFs for other recruitments (e.g. Utpad Rasayan Parikshak), but an answer key alone is not a question booklet. Do not count those as paper leads unless the matching official booklet is located.


### BSSC 2018 Utpad Rasayan Parikshak — two official paper/key PDFs confirmed
- Advt. 18010116, Utpad Rasayan Parikshak examination held 19-08-2018. Official notice/form PDF records the appeared candidates and the model-answer publication for booklet numbers 500313 (GK) and 400313 (Chemistry): https://bssc.bihar.gov.in/Advertisement/NOTICE%20%26%20FORM_2.PDF
- General Knowledge & Numerical Ability, booklet serial 500313, 150 questions: https://bssc.bihar.gov.in/Advertisement/G.K%20%26%20N.A_M.A.PDF . The official model-answer pages are included in the same PDF after the question booklet.
- Chemistry, booklet serial 400313, 150 questions: https://bssc.bihar.gov.in/Advertisement/CHEMISTRY_M.A.PDF . The official model-answer pages are included in the same PDF after the question booklet.
- Keep model answers as a separate answer-key layer and match by booklet serial. No question text imported; rights review required.


### BSSC Advt. 0111 — 2018 limited clerk booklets
- Official Notice Board records three uploads on 20-09-2018 for the Limited Competitive Examination of Clerk from Group D to Group C for appointment in Rajkiyakrit High Schools, Advt. 0111.
- Hindi booklet and model answer: https://bssc.bihar.gov.in/Advertisement/hindi1.PDF — official model-answer page identifies booklet serial 100301 and Q1–100.
- General Knowledge booklet and model answer: https://bssc.bihar.gov.in/Advertisement/GK1.PDF — official model-answer page identifies booklet serial 200329 and Q1–100.
- Mathematics booklet and model answer: https://bssc.bihar.gov.in/Advertisement/maths.PDF — answer page covers Q1–100; booklet serial OCR is unclear and remains unresolved.
- These are combined question-booklet/model-answer PDFs; split question and key sections and preserve the booklet serial. Exact examination date is not confirmed by the notice-board upload date. Rights review required; no question text imported.


### BSSC Graduate Assistant Teacher (Trained) — 2016 official booklet lead
- Advt. 01010116, Rajkiya Ambedkar Awasiya Uchch Vidyalaya, General Studies question booklet: https://bssc.bihar.gov.in/Advertisement/01010116-QB-GK.pdf
- Official-linked catalogue records Test Booklet 2016, General Studies, 150 questions and 2h15 duration. Direct PDF was not accessible to the web reader in this pass, so booklet serial, printed pages and full cover metadata remain pending primary-file inspection.
- Matching official Hindi model-answer PDF: https://bssc.bihar.gov.in/Advertisement/01010116-MA-Hindi.pdf; answer key is for booklet 23537, Q1–100, with deleted-question markers. Keep as a separate answer-key asset and do not apply it to the General Studies booklet without booklet serial confirmation.
- Rights review required; no question text imported.


### BSSC Office Attendant 2024 and recruitment papers 2025 — official links catalogued
- Office Attendant 8th-level 2024: official paper PDF https://bssc.bihar.gov.in/Advertisement/5101136_08_A.pdf; matching answer key https://bssc.bihar.gov.in/Advertisement/08_Model.pdf. Official notice 09-10-2024 confirms exam held 15-09-2024; catalogue metadata records 100 questions / 11 pages; cover serial pending inspection.
- Office Attendant 10th-level 2024: official paper PDF https://bssc.bihar.gov.in/Advertisement/3102059_10_I.pdf; matching answer key https://bssc.bihar.gov.in/Advertisement/10_Model.pdf. Official notice 09-10-2024 confirms exam held 19-09-2024; catalogue metadata records 100 questions / 11 pages; cover serial pending inspection. Keep 8th/10th-level papers distinct.
- Office Attendant Advt. 02/2022, Preliminary 11-05-2025: official paper https://bssc.bihar.gov.in/Advertisement/Qn_SET_A.pdf; official model answer https://bssc.bihar.gov.in/Advertisement/Model_ans.pdf. 100-question pattern is confirmed; booklet serial/cover details pending.
- Welfare Organiser and Lower Division Clerk (Sainik Kalyan), Advt. 02/25: official Set A paper https://bssc.bihar.gov.in/Advertisement/0225_SET-A.pdf; official model answer https://bssc.bihar.gov.in/Advertisement/0225_MODEL_ANS.pdf. Exam date and cover metadata pending.
- Field Assistant (Agriculture Department), Advt. 03/25: official Set A paper https://bssc.bihar.gov.in/Advertisement/03_25_SET_A.pdf; official model answer https://bssc.bihar.gov.in/Advertisement/03_25_Model_Ans.pdf. Official BSSC notice dated 11-09-2025 confirms exam held 10-08-2025; official key covers Q1–150. Cover metadata pending direct inspection.
- The 2025 paper and key PDFs are separate official assets; answer keys must be mapped by advertisement and set. All listed records remain source leads, not imported question text. Rights review required.


### BSSC Office Attendant Mains 2026 — answer keys only, no question booklet found
- BSSC published four Set A–D answer-key PDFs for Advt. 02/2022 Mains, exam date 26-05-2026: https://bssc.bihar.gov.in/Advertisement/02_2022_main_set_A.pdf and corresponding `_set_B.pdf`, `_set_C.pdf`, `_set_D.pdf`.
- Each file is a one-page key grid for Q1–100, not a question booklet. Do not count as PYQ question text or infer question content from answers. A public official question booklet was not located in this pass.


### CSBC 2025 Constable — official result and OMR evidence checked
- Advt. 01/2025 official recruitment notice (10-03-2025) specifies one 100-question, 100-mark objective written paper, two hours: https://csbc.bihar.gov.in/Advt/Notice%20-%2011-03-2025.pdf
- Official CSBC written-exam result notice confirms six sittings: 16-07-2025, 20-07-2025, 23-07-2025, 27-07-2025, 30-07-2025 and 03-08-2025, and total attendance; this confirms sittings, not six paper PDFs: https://csbc.bihar.gov.in/Advt/Results-01-2025-Written-Exam-for-PET.pdf
- Official 2025 notice and earlier 2023/2024 documents expose specimen OMR sheets and instructions only (e.g. https://csbc.bihar.gov.in/Advt/NB-2023-09-11-01.pdf and https://csbc.bihar.gov.in/Advt/NB-2024-07-11-01.pdf). These are answer-sheet templates, not question booklets.
- No public permanent official question booklet PDF or public answer-key PDF was located for Advt. 01/2025 in this pass. Do not count six sittings or OMR specimens as papers/questions.


### BPSC archive false-positive filter — TRE 2023 model booklet is not an actual paper
- Official archive PDF https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Archive/2023/NB-2023-07-11-05.pdf is headed “For Secondary School Social Science Teacher”, but the body is a model/template: question placeholders and a “MODEL” section with blank Q1–40 / H/1–40 / G/1–40 / E/1–40 / P/1–40 entries, not actual exam questions. Exclude from actual PYQ count and do not import as a question paper.
- BPSC Question Booklets page https://bpsc.bihar.gov.in/question-booklets/ currently exposes an empty PDF selector and a TablePress activation message in rendered page text; it does not enumerate downloadable papers in this pass. The official FAQ identifies the archive route, but completeness remains unverified.


### BSSC late-2026 CBT status — candidate-specific question access is not a public archive
- Stenographer/Steno Typist-III, Advt. 07/25: written CBT held 01-12-2026 in two shifts. Official BSSC notice dated 14-12-2026 says each candidate could log in using roll number and date of birth to view/download their own question, response and answer key from 14–18 Dec 2026. This is time-limited candidate-specific access, not a public permanent PDF archive; objection fee was ₹50 per question. Do not scrape candidate sessions or redistribute candidate-specific records. Official notice: https://bssc.bihar.gov.in/Advertisement/5513_07_25_objection_notice.pdf
- Field Assistant Mains, Advt. 03/25: scheduled for 14-12-2026, then postponed by official notice dated 08-12-2026; new date not announced in the notice. No mains question paper exists from a completed sitting yet. Official: https://bssc.bihar.gov.in/Advertisement/5405_03_25_exam_postpone.pdf
- Sports Trainer, Advt. 08/25: scheduled for 15-12-2026, then postponed by official notice dated 08-12-2026; new date not announced in the notice. No completed exam paper yet. Official: https://bssc.bihar.gov.in/Advertisement/5407_08_25_exam_postpone.pdf
- The BSSC stenographer practice-test demo is only a CBT-interface familiarization tool, not an exam question paper or pattern benchmark.


### BPSC TRE 3.0 — bulk official-paper index mapped to direct PDFs
- The BPSC Question Booklets page's TRE 3.0 (Advt. 22/2024) section is indexed with 52 individual official paper entries covering Classes 1–5, 6–8, 9–10, 11–12 and a 6–10 Computer second sitting. An independent catalogue links each entry to the original BPSC domain and identifies dates/subjects; BPSC's own PDFs were opened for direct-source verification.
- 26 individual TRE 3.0 direct official PDF URLs have now been added to `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`, with class, subject, sitting/date, question count and printed-page metadata where confirmed. This is a partial extraction of the 52-entry catalogue, not a claim that all 52 have been imported or verified.
- Newly covered direct papers include Class 1–5 Language & GS; Class 6–8 English, Hindi, Sanskrit, Social Science; Class 9–10 Arabic, Bengali, Dance, English, Fine Arts, Maithili; and Class 11–12 Accountancy, Arabic, Bengali, Bhojpuri, Botany, Business Studies, Chemistry, Computer Science, Economics, English, Entrepreneurship, Geography, Home Science and Maithili; plus Class 6–10 Computer (2nd Sitting).
- Common TRE 3.0 paper structure is 150 questions, 150 marks, 2h30; individual covers and printed pages have been inspected for the papers whose codes/pages are stated in the CSV. Keep each class/subject/sitting distinct. No question text imported; rights review is still required.
- Additional BPSC official paper: Mineral Development Officer Advt. 36/2025, General Knowledge, booklet code 12/KVPP/M-2025-01, serial 2000953, 100 questions, 32 pages, exam 09-08-2025.
- BPSC 2023 Philosophy booklet code 24/HV/M-2023-24 (40 pages, 150 marks) is now catalogued as a direct official paper, but exact advertisement/class level remains unconfirmed.


### BPSC TRE 1.0 and TRE 2.0 additional paper leads
- TRE 1.0 Advt. 26/2023: 20 official subject-paper PDFs (Class 09–10 and 11–12) have been catalogued from the BPSC Question Booklets page. The subject papers use 120 questions, 120 marks, 2 hours; official PDFs are bilingual. Class 09–10 and Class 11–12 subject papers were held 26-08-2023 (different sittings). One direct URL could not be retrieved in this pass; all other links have PDF page counts and many have cover codes verified. Individual records are in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`.
- TRE 1.0 primary-school General Studies Paper-2, first sitting: code 16/PV/M-2023-02, 120 questions, 48 pages, exam 24-08-2023, direct official PDF catalogued.
- TRE 2.0 Advt. 27/2023: Class 06–08 Mathematics & Science paper (09-12-2023), code 22/MIV/M-2023-05, 150 questions, 48 pages; Class 01–05 Language & General Studies (14-12-2023), code 21/PV/M-2023, 150 questions, 56 pages. Both direct official PDFs cover-checked.
- This expands the direct BPSC paper register beyond TRE 3.0. It is still a partial extraction of the 99-paper 2023 catalogue; do not treat 99 as collected/imported records.


### BPSC Assistant Engineer objective papers — 2024 and 2025
- Advt. 32/2024 (Civil) and 33/2024 (Mechanical), PHED: eight official booklets catalogued — common Papers I–IV, Civil Papers V–VI, Mechanical Papers V–VI. Exam window 18–19 Dec 2024; exact paper-wise date/shift remains to be reconciled with the detailed schedule. Each booklet has 50 questions and generally 12 printed pages; cover codes, series and serials recorded where visible.
- Advt. 29/2025 (Civil), 30/2025 (Mechanical), 31/2025 (Electrical): ten official booklets catalogued — common Papers I–IV and Civil/Mechanical/Electrical Papers V–VI. Official schedule: Paper I 17-07-2025, Paper II 17-07-2025, Paper III 18-07-2025, Paper IV 18-07-2025, Papers V–VI 19-07-2025. Each booklet has 50 questions; pages are 12 except Paper III (16). Direct PDFs and booklet metadata are in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`.
- Keep all branch-specific papers and paper numbers distinct. These are direct official paper leads; no question text imported and rights review is required before republication.


### BPSC MDO Advt. 36/2025 — second subject paper confirmed
- In addition to General Knowledge (12/KVPP/M-2025-01), the official Mineral Policy and Related Acts, Rules and Regulations booklet is available: https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/Mineral-Policy-and-Related-Acts-Rules-and-Regulation.pdf
- Cover confirms code 12/KVPP/M-2025-04, Series E, serial 2110629, 100 questions, 1.5 hours and 32 pages. Official final key confirms exam date 09-08-2025 and sets E–H.
- Keep GK and Mineral Policy as separate papers; final key contains deleted-question markers. Rights review required; no question text imported.


### BPSC 2025 DSO and 71st CCE — answer-key-only checks
- District Statistical Officer/Assistant Director Advt. 38/2025 Preliminary: official answer-key PDF exists for General Studies, sets I–L, 150 questions, exam date 03-08-2025. The answer key is not a question booklet; no public official question-paper PDF was located in this pass. Keep key separate; do not count 150 answer positions as question text.
- Integrated 71st CCE Mains (April 2026): official result/DV records confirm the examination cycle, but no public official question-paper PDF was located in the question-booklet/archive search pass. Keep this as an archive gap, not an imported paper.


### BPSC 69th CCE Mains — official descriptive and optional papers
- General Studies-I (04-01-2024) and General Studies-II (05-01-2024) official student-copy descriptive papers are direct BPSC PDFs, 3 hours / 300 marks each.
- Seven optional papers now catalogued with official cover metadata: Anthropology (134 questions, 48 pages), Political Science & International Relations (100/32), Management (100/32), Public Administration (100/40), Urdu Language & Literature (100/19), Philosophy (100/32), Sociology (100/32). Optional exam date 20-01-2024, confirmed by BPSC schedule.
- Direct PDFs and booklet codes/serials are in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`. These are Mains papers, not 69th CCE Prelims. A public official Prelims question booklet was not located in this pass.


### BPSC 69th CCE Mains — further optional subjects and linked specialist papers
- The 69th CCE optional-subject register now has 18 direct official BPSC papers: Anthropology, Botany, Commerce & Accountancy, Economics, Electrical Engineering, Geology, Geography, History, Law, Labour & Social Welfare, Management, Mathematics, Mechanical Engineering, Philosophy, Political Science & International Relations, Public Administration, Sociology and Urdu Language & Literature.
- Most optional papers are 100 questions / 100 marks / 2 hours; Electrical Engineering has 125 questions / 56 pages. Booklet codes, series, serials and page counts are recorded where verified; uncertain cover metadata remains explicitly pending in the CSV.
- General Hindi (03-01-2024) has also been added as a descriptive core Mains paper. GS-I and GS-II are already catalogued. The 69th CCE Essay paper and Prelims booklet were not located in this pass.
- Separate linked specialist papers, not to be merged into the CCE optional-subject set: CDPO Psychology (20-01-2024, 3h/300 marks), FAO Economics and Statistics (21-01-2024, each 3h/300 marks). Their exact advertisement number remains pending; source codes distinguish them from regular CCE optional papers.


### BPSC 69th CCE Mains — four more optional subjects and General Hindi
- Added official 69th CCE optional papers: Psychology (code 20/FI/CC/M-2023-24, Series B, serial 20966), Physics (20/FI/CC/M-2023-22), Statistics (20/FI/CC/M-2023-27) and Zoology (20/FI/CC/M-2023-28). Each is 100 questions, 100 marks, 2 hours and 32 pages; Series B confirmed, serials pending where not extracted.
- Added General Hindi core Mains paper (code 20/FI/CC/M-2023-01), 3 hours / 100 marks, exam 03-01-2024.
- The 69th CCE optional register now contains 22 distinct subject papers; it is still not asserted to be the complete optional-subject list. Keep CCE optional Psychology/Statistics distinct from CDPO Psychology and FAO Statistics papers.


### BPSC lead-register integrity checkpoint
- `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv` now contains 201 data rows and 201 unique official PDF URLs after removing a duplicate General Hindi entry. This is a source-lead count only; it is not a count of question records imported into Exam Universe.
- Coverage includes TRE 1.0 (21 papers including primary GS), TRE 2.0 (2 direct papers), TRE 3.0 (26 direct papers), 69th CCE Mains (22 optional subjects plus core papers and linked specialist papers), Assistant Engineer 2024/2025 (18 papers), MDO 2025 (2), Vice Principal 2024/2025 (2), and other BPSC booklets. Remaining archive entries and unverified cover metadata remain open.


### BPSC 32nd Bihar Judicial Services — 12 official papers
- Preliminary (04-06-2023): General Studies (100 questions, 100 marks, 90 minutes, 32-page official PDF) and Law (150 questions, 150 marks, 2 hours; official PDF link confirmed but not retrievable in this pass).
- Mains (25–29 Nov 2023 window): General Knowledge, Elementary General Science, General Hindi, General English, Law of Evidence & Procedure, plus five optional law papers: Constitutional & Administrative Law, Hindu & Muhammadan Law, Transfer of Property/Equity/Trusts/Specific Relief, Contracts & Torts, Commercial Law.
- All ten Mains papers are direct official BPSC student-copy PDFs. Compulsory paper codes 15/CBL/M-2023-01 to -05; optional law codes -06 to -10. Page counts and marks recorded in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`. Candidates choose three optional law papers; do not count all five as compulsory for each candidate.
- Rights review required; no question text imported.


### BPSC 70th CCE Mains — expanded direct official paper register
- The 70th CCE Mains paper index lists 42 individual entries across optional subjects, core papers and related CDPO/FAO specialist papers. 28 direct BPSC PDF URLs are now individually catalogued in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`; 14 index entries remain to be resolved to distinct official PDFs or verified as separate records.
- Newly cover-checked optional papers include Mechanical Engineering (code 20, 100 Q/32 pp), Philosophy (21, 100/32), Physics (22, Series K, 100/32), Psychology (24, Series K, 100/32), Sociology (26, 100/32), Statistics (27, 100/40).
- Added CDPO Labour & Social Welfare and Psychology descriptive papers (29-04-2025, 3h/300 marks) alongside the already catalogued Home Science CDPO paper; these are separate from CCE optional papers. FAO Economics remains separate (30-04-2025, 3h/300 marks).
- Core papers: Essay (25-04-2025), General Hindi (25-04-2025), GS-I (26-04-2025), GS-II (28-04-2025). CCE optional MCQ papers are dated 29-04-2025. All direct official links and metadata are in the CSV; no question text imported.


### BPSC 70th CCE-linked FAO papers and Zoology
- Added official 70th CCE optional Zoology booklet: code 02/GO/CC/M-2025-28, Series K, serial 9080034, 100 questions, 24 pages, exam 29-04-2025.
- The three FAO specialist papers are now individually catalogued: Economics (code 44, serial 3400063), Mathematics (code 45, serial 3450011) and Statistics (code 46, serial 3500017). Each is a 3-hour / 300-mark descriptive paper dated 30-04-2025. Keep them separate from regular CCE objective optional Economics/Statistics.
- The 70th CCE official catalogue has all 44 direct BPSC PDFs catalogued: two Prelims sittings, four compulsory Mains papers, 31 optional subjects and seven FAO/CDPO specialist papers. No entries remain unresolved in this 44-PDF catalogue.


### BPSC 70th CCE Mains — three additional language optional papers
- Sanskrit Language & Literature: code 02/GO/CC/M-2025-33, Series I, 100 questions, 16 pages.
- Pali Language & Literature: code 02/GO/CC/M-2025-36, Series K, 100 questions.
- Maithili Language & Literature: code 02/GO/CC/M-2025-37, Series K, 100 questions, 16 pages.
- All three are direct official BPSC PDFs for the 29-04-2025 optional-paper sitting. The 70th CCE catalogue now has 44 direct official PDFs out of 44 catalogue entries; no entries remain unresolved in this 44-PDF catalogue.


### BPSC 71st CCE — official Prelims and all 37 Mains PDFs
- Prelims (13-09-2025): General Studies booklet code 11/GA/CC/PT-2025, 150 questions, 2 hours; direct BPSC PDF scan has 46 pages while printed booklet has 48 including two rough-work pages omitted from the scan.
- Mains (April 2026): all 37 official BPSC PDFs now catalogued — 29 optional subjects, four compulsory papers (General Hindi, Essay, GS-I, GS-II) and four Financial Administrative Officer (FAO) specialist papers (Commerce, Economics, Mathematics, Statistics).
- Schedule dates: General Hindi and Essay 25-04-2026; GS-I 27-04-2026; GS-II 28-04-2026; 29 optional papers 29-04-2026; four FAO papers 30-04-2026. Optional-paper question counts remain pending cover verification for some subjects; do not infer them from marks.
- Direct official links and PDF page counts are in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`. Keep regular CCE optionals separate from FAO papers. No question text imported; rights review required.

### BPSC Assistant Engineer official paper additions — direct PDFs checked
- Combined Assistant Engineer Advt. 29/2025–31/2025: General English Paper I (code 10/CME/M-2025-01, 50 questions, 12 pages) is catalogued as a common-paper lead; exact sitting date remains pending cross-check. General Studies Paper III, General Engineering Science Paper IV, Civil Papers V/VI and Electrical Papers V/VI have separate direct official PDFs for this 2025 examination.
- Combined Assistant Engineer Advt. 29/2025–31/2025: Civil Engineering Papers V and VI (codes 10/CME/M-2025-05 and -06) and Electrical Engineering Papers V and VI (codes -09 and -10) are direct official BPSC PDFs. Each has 50 questions, 1 hour, 12 printed pages; booklet series/serials were inspected and recorded in `BPSC-INDIVIDUAL-PAPER-LEADS.csv`. Exam date 19-07-2025 is consistent with official exam programme.
- All seven additions remain rights-review-only; no question text imported. Similar set/series variants are not counted as separate subject papers.



### BPSC Assistant Engineer Civil 2022 — four additional direct official papers
- Advt. 07/2020: General English Paper I (code 27/AE/C/M-2022-1, Series A, serial 102742, 50 questions, 8 pages); General Hindi Paper II (code -2, serial 102639, 50 questions, 8 pages); General Studies Paper III (code -3, serial 103602, 50 questions, 8 pages); and Civil Engineering Paper VI (code -6, Series C, serial 302698, 50 questions, 11 pages).
- Each booklet cover and question count were inspected from the official BPSC PDF. The exact sitting date is not inferred from handwritten annotations or filename metadata.
- Combined with the already catalogued Civil Engineering Paper V, these are separate papers within the same Assistant Engineer Civil mains sequence. Rights review remains required; no question text imported.


- Additional Advt. 07/2020 Civil mains paper located: General Engineering Science Paper IV, code 27/AE/C/M-2022-4, Series A, serial 102101, 50 questions, 12 pages. Official final revised answer-key notice identifies the examination date as 14-10-2022. Direct PDF and key notice are recorded in the BPSC paper register/source notes.


### CSBC Driver Constable Advt. 02/2025 — completed exam, specimen OMR only
- Official notice dated 18-11-2025 confirms the written examination was held 10-12-2025 in a single shift, 12:00–14:00, for Driver Constable Advt. 02/2025 (4,361 vacancies).
- The notice's attached appendix is explicitly a specimen OMR sheet marked as a copy specimen; it shows a 100-answer grid and paragraph-copy field. It is not a question booklet or answer key.
- The CSBC new portal's Advt. 02/2025 archive records written-exam result on 30-12-2025 and later PET/DET notices. No public official question-booklet PDF or answer-key PDF was found in the indexed archive reviewed. Keep candidate-specific access separate; do not count the OMR template as a paper.
- Official notice: https://csbc-bih.bihar.gov.in/storage/notification/document/Notice%20-18-11-2025-Driver.pdf ; official Advt. 02/2025 archive: https://csbc-bih.bihar.gov.in/advertisement-by-group-details/52


### BPSSC — Police SI Advt. 02/2023, Advt. 05/2025 and older cycles
- Official BPSSC notice index confirms Advt. 02/2023 Police SI cycle: preliminary notices in Nov–Dec 2023, prelim result 25-01-2024, mains examination notice for 25-02-2024, mains result 15-03-2024 and final result 09-07-2024. The reviewed official notice trail contains admit-card, centre-list and result documents, but no public permanent question-booklet PDF or official answer-key PDF was located.
- Advt. 05/2025 Police SI: official index records the preliminary exam schedule/centre notices for 21-01-2026, prelim result 16-03-2026, and later mains/PET notices. Search of the official notice index and indexed PDF results found no public permanent question booklet or answer key. Candidate marks/result records are not question papers.
- BPSSC e-admit-card notices contain specimen OMR instructions/templates, including paragraph-copy fields; these are answer-sheet practice materials, not question booklets.
- Advt. 01/2019 result notice records historical incidents of question-booklet removal/social-media upload; third-party circulated scans are not official source provenance. Exclude those from verified PYQ until an official BPSC/BPSSC source is identified.
- Official source: https://bpssc.bihar.gov.in/ ; examples of OMR-only notices: https://bpssc.bihar.gov.in/Notices/Notice%20E-Admit%20Card%20on%20website%203.pdf and https://bpssc.bihar.gov.in/Notices/NB-2024-02-01-01.pdf


- The coaching portal also lists the 2027–2029 JEE/NEET free-coaching admission test with a tentative date of 27-12-2026 and admit-card access. As of the latest indexed portal snapshot, no post-exam 2026 question booklet or answer key was found. Treat this as a pending source lead only; do not infer that the exam occurred or add any 2026 question records until an official paper is located.


### BPSC Assistant Engineer 2022 — combined Civil/Mechanical/Electrical paper series
- Additional common papers for the combined AE cycle (Advt. 03/2020, 08/2020 and 09/2020): General English Paper I (code 28/AE/CME/M-2022-1, Series D, serial 400214, 50 questions, 8 pages); General Hindi Paper II (code -2, Series D, serial 405131, 50 questions, 8 pages); General Studies Paper III (code -3, Series A, serial 105667, 50 questions, 8 pages); and General Engineering Science Paper IV (code -4, Series A, serial 105911, 50 questions, 12 pages). The official revised final key notice confirms 14-10-2022 for Paper IV; exact sitting dates for Papers I–III are not independently mapped.
- Branch-specific booklets: Mechanical Engineering Paper V (code 28/AE/CME/M-2022-7, Series B, serial 203531) and Paper VI (code -8, Series A, serial 103769); Electrical Engineering Paper V (code -9, Series B, serial 200055) and Paper VI (code -10, Series A, serial 100082). Each contains 50 questions and 12 pages. Branch-to-advertisement mapping and exact sitting dates remain pending; do not infer from filenames.
- These eight direct official PDFs are separate from the 2022 Civil-only series (code 27/AE/C/M-2022). All remain rights-review-only; no question text imported.


### BSSC Office Attendant Advt. 02/2022 Mains 2026 — answer-key-only assets
- Official BSSC Notice Board confirms the Office Attendant Mains examination was held 26-05-2026. The commission published official ideal-answer PDFs for Sets A, B, C and D on 04-06-2026; each key covers Q1–100. Example Set A: https://bssc.bihar.gov.in/Advertisement/02_2022_main_set_A.pdf
- The related official objection form confirms exam date, candidate-specific roll number and set selection. The four answer-key PDFs are answer-key assets, not question booklets. No public permanent Mains question-paper PDF was located in this pass.
- Do not infer or reconstruct question text from the answer keys; keep the four sets as separate key assets and do not add them as question records.


### CSBC additional completed recruitment cycles — official paper availability audit
- Bihar Police Constable Advt. 01/2023: official notice confirms six written-exam sittings on 07, 11, 18, 21, 25 and 28-08-2024; written result 14-11-2024 and final selection list 09-05-2025. The reviewed official group/department archive exposes admit-card/OMR instructions, results and recruitment notices; no public question-booklet PDF or official answer-key PDF located.
- Prohibition Constable Advt. 02/2022: official centre notice confirms written exam 14-05-2023, 10:00–12:00; result notices follow in July/November 2023. No public official question booklet or answer key located; OMR instructions are not question content.
- Prohibition Constable Advt. 02/2021: official centre notice confirms written exam 27-02-2022, 10:00–12:00. The indexed official archive contains centre/admit-card/OMR and result notices; no public question booklet or answer key located.
- CSBC combined Advt. 03/2025 (Prohibition Constable, Jail Warder, Mobile Squad Constable): written-exam result notices were published 18-08-2026 for all three departments, confirming completed written examinations. Exact sitting date not inferred from result date. No public official question booklet or answer-key PDF surfaced in the indexed archive.
- CSBC Constable Advt. 01/2026 (General Duty Close Cadre) and Advt. 02/2026 (Constable Operator): official written-result notices were published 18-08-2026. The notices reviewed provide result/selection trail, not question booklets; no public question-paper PDF or answer-key archive located in this pass.
- These completed exam cycles expand the source audit only; exam dates, result dates and OMR templates are not question records.


- Prohibition Constable Advt. 01/2022 (separate 76-vacancy cycle): official archive confirms written examination on 16-10-2022 and written-result/PET-shortlisting notices on 28-10-2022. No public question booklet or official answer-key PDF located; keep separate from Advt. 02/2022 and Advt. 02/2021.


### BPSC 69th CCE Prelims 2023 — answer-key-only assets
- Official provisional GS key for the 30-09-2023 examination: https://bpsc.bihar.gov.in/Archive/2023/NB-2023-10-06-03.pdf
- Official final GS key for the same sitting: https://bpsc.bihar.gov.in/Archive/2023/NB-2023-10-28-03.pdf
- Both PDFs contain Series A–D answer mappings and remarks; they are answer keys, not the question booklet. No direct official 69th Prelims question-paper PDF was located in this pass. Keep the answer-key assets separate from question records and do not reconstruct question text from them.
