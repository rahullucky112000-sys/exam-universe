# Exam Universe — Master PYQ Collection (STAGING ONLY)

**Branch:** pyq-master-collection  
**Purpose:** Build and audit the complete legally reusable PYQ collection before any learner-facing website upload. This branch is NOT the GitHub Pages publishing branch.

## Non-negotiable collection rules
- Keep actual PYQs, official model-paper questions, and original practice questions in separate datasets.
- A question is not a verified PYQ unless exam, year, paper/set/shift and source evidence are recorded.
- Keep answer-key status separate from text provenance. Official final-key match is preferred.
- Record exact source URL, source owner, paper date/year, language, set/shift, question number, subject/topic, answer source, rights/reuse basis, extraction status, duplicate fingerprint and review status.
- Publicly viewable does not automatically mean freely republishable. Where reuse rights are unclear, preserve only bibliographic/source links and do not republish question text until permission/licence is established.
- Do not bypass login, DRM, expiring candidate portals, rate limits, or access restrictions.
- Do not count source pages, PDFs, question estimates or candidate dataset claims as imported question records.
- Keep all costs at ₹0; no paid APIs, paid datasets, paid OCR or subscriptions.

## Master collection lanes

### A. School boards
1. Bihar School Examination Board (BSEB) — Matric and Intermediate, all subjects, all available years and sets.
   - Official portal: https://biharboardonline.bihar.gov.in/
   - Matric model paper portal: https://biharboardonline.com/modelpapermatric.html
   - Inter model paper portal: https://biharboardonline.com/modelpaperinter.html
   - Free third-party year/subject indexes (discovery only; verify against paper): https://schools.aglasem.com/bihar-board-class-10-previous-year-question-papers/ and https://schools.aglasem.com/bihar-board-class-12-previous-year-question-papers/
2. CBSE Class 10 and 12 — all subjects/sets/years available.
   - https://www.cbse.gov.in/
   - https://cbseacademic.nic.in/
3. ICSE / ISC — source discovery and rights review required.
   - https://cisce.org/
4. NIOS — secondary and senior secondary.
   - https://www.nios.ac.in/
5. Other state boards — source discovery required board-by-board; include only sources with lawful reuse basis.

### B. Bihar recruitment and state examinations
1. BPSC — question booklets and answer keys: https://bpsc.bihar.gov.in/question-booklets/
2. BPSSC (Bihar Police SI and related): https://bpssc.bihar.gov.in/
3. CSBC (Bihar Police Constable and related): https://csbc.bihar.gov.in/
4. BSSC and Bihar state recruitment examinations: https://bssc.bihar.gov.in/
5. Bihar teacher recruitment / STET / TRE — official BPSC/BSEB notices, booklets and keys; source discovery by recruitment cycle required.

### C. National competitive examinations
1. UPSC current question papers: https://upsc.gov.in/exam-documents/question-papers/
2. UPSC previous-paper archive: https://upsc.gov.in/archived-exam-documents/question-papers/
3. CTET question-paper archive: https://ctet.nic.in/archive/
4. CTET final answer keys: https://ctet.nic.in/previous-year-final-answer-key/
5. SSC answer key and response-sheet notices: https://ssc.gov.in/home/answer-key
6. NTA previous-year exam papers: https://nta.ac.in/Downloads
7. UGC-NET answer keys/archive: https://ugcnet.nta.ac.in/AnswerKey.html and https://ugcnet.nta.ac.in/archive.html
8. JEE Advanced: https://jeeadv.ac.in/
9. Railway RRB — regional official portals and notice/response-sheet windows; access and retention conditions must be checked per exam.
10. Defence examinations (NDA, CDS, AFCAT, Agniveer, etc.) — official recruiting body papers/keys where publicly released.
11. Banking (IBPS, SBI, RBI, NABARD) — many circulating PYQs are memory-based; label as recalled/memory-based, never official PYQ unless an official booklet exists. Do not copy restricted exam content.
12. Other national/state exams — add only after official source and lawful reuse review.

## Additional Bihar recruitment source matrix
- Detailed staged matrix: `staging/BIHAR-RECRUITMENT-SOURCE-MATRIX.md`.
- BPSC official booklet hub includes CCE and recruitment examinations; a 2023 official GS booklet sample was located. A third-party index claims 561 BPSC papers across 56 exams, but this is discovery metadata only and every PDF must be verified at the BPSC domain before collection/counting.
- BSSC, CSBC and BPSSC official portals have been added to a cycle-by-cycle discovery queue; no permanent comprehensive archive was confirmed for CSBC/BPSSC in this pass.


## Expanded national source matrix
- Detailed staging file: `staging/NATIONAL-PYQ-SOURCE-MATRIX.md`.
- CBSE official actual-paper hub exposes subject-wise 2024–2026 papers; separate CBSE SQP archive covers sessions 2014–15 through 2025–26. SQPs are model/sample papers, not actual PYQs.
- UPSC official current-paper hub, archived-paper hub and previous-exam-details hub report 49, 113 and 245 grouped/index records respectively. These are index entries, not question counts.
- CTET official archive lists papers from Dec 2018 through Feb 2026 sessions, and a separate final-answer-key index; map each paper to its exact session/date/set key.

## Verified source hubs confirmed in initial discovery
- CTET archive lists papers for Feb 2026, Dec 2024, Jul 2024, Jan 2024, Aug 2023, Dec 2022, Dec 2021, Jan 2021, Dec 2019, Jul 2019 and Dec 2018. This is a source index, not a count of imported questions.
- UPSC archive page reports 113 archive entries; current question paper page lists current/recent exams. Each exam and paper link still needs enumeration and reuse review.
- NTA Downloads has a “Previous years Exam Papers” search by year, exam type and paper.
- SSC publishes question paper cum response sheets and answer-key windows for selected exams; some links are time-limited or candidate-login restricted and are not assumed reusable.
- BSEB class 10 and 12 third-party indexes list broad subject/year coverage; each PDF must be independently checked against provenance and rights.

## Existing project records (pre-staging snapshot; not a new import)
- Bihar PYQ JS dataset: 9 records; all currently require review (including 2011 Physics records).
- Competitive PYQ JS dataset: 57 records previously staged (CTET 19, BPSC 38); provenance/rights and per-record answer status must be audited before publication.
- These counts are project records only, not proof that the full paper archives have been collected.

## Status ledger
| Collection lane | Discovery status | Download/ingest | Answer verification | Rights review | Publish |
|---|---|---|---|---|---|
| BSEB Matric all subjects/years | In progress | Pending | Pending | Pending | Hold |
| BSEB Intermediate all subjects/years | In progress | Partial source links; records need review | Pending | Pending | Hold |
| CBSE 10/12 | Source hub identified | Pending | Pending | Pending | Hold |
| ICSE/ISC | Pending | Pending | Pending | Pending | Hold |
| NIOS | Pending | Pending | Pending | Pending | Hold |
| BPSC | Official booklet hub identified | Partial existing records | Per-record audit | Pending | Hold |
| BPSSC/CSBC/BSSC | Official hubs identified | Pending | Pending | Pending | Hold |
| UPSC | Official current + archive hubs identified | Pending | Pending | Pending | Hold |
| CTET | Official archive + key hubs identified | Partial existing records | Per-record audit | Pending | Hold |
| SSC | Official answer-key hub identified | Access windows vary | Pending | Pending | Hold |
| NTA/JEE/NEET/CUET/UGC-NET | Official downloads/key hubs identified | Pending | Pending | Pending | Hold |
| Railway RRB | Official regional hubs to enumerate | Pending | Pending | Pending | Hold |
| Banking/insurance | Official disclosure varies; memory-based material separated | Pending | Pending | Pending | Hold |
| Other state/central exams | To enumerate | Pending | Pending | Pending | Hold |

## Next collection sequence
1. Enumerate BSEB all subjects, classes and years; capture source PDF links and metadata only first.
2. Enumerate Bihar recruitment bodies and exam cycles.
3. Enumerate UPSC, CTET, SSC and NTA official paper/answer-key listings.
4. Enumerate RRB and other national/state bodies.
5. Download only freely accessible sources; check rights before text republication.
6. Extract, normalize, deduplicate and verify questions into staging datasets.
7. Run a full audit; only then merge approved records to the website branch in one planned publication.

**Current state: source inventory initialized; no new question records imported by this staging document.**


## Expanded State PSC and Union Territory source coverage (28 December 2026)
Detailed paper-level discovery notes are maintained in `staging/NATIONAL-PYQ-SOURCE-MATRIX.md`. Additional official archive routes confirmed in the latest audit:
- UPPSC, TNPSC, Kerala PSC, MPPSC, RPSC, MPSC Maharashtra, CGPSC, JPSC, OPSC, APSC, WBPSC, HPSC, GPSC Gujarat.
- APPSC Andhra Pradesh, TGPSC, KPSC Karnataka.
- HPPSC, Goa GPSC, Sikkim SPSC, UKPSC (official portal/archive navigation; paper-level inventory pending).
- Meghalaya MPSC, Manipur PSC, Nagaland PSC, Mizoram PSC, Arunachal Pradesh PSC.
- Tripura PSC, JKPSC, Puducherry DP&AR and Ladakh LSSSSB (current LSSSSB previous-paper page is empty).
- Important classifications: official question-paper archives, official answer-key-only pages, institutional discovery catalogues, candidate-only/expiring response sheets and departmental examination papers must remain distinct.
- Several sources explicitly reserve copyright or provide only temporary/candidate-specific access. Do not bulk-republish those question texts without a documented reuse basis.
- Source discovery does not mean PDFs downloaded or questions imported. No question-record count is added by this state/UT source audit.


## Bihar source audit reconciliation — 28 December 2026
- BPSC: official question-booklet hub; 70th CCE 13-Dec-2024 final key (sets E–H) and 71st CCE 13-Sep-2025 final key (sets E–H) directly confirmed. The 70th CCE 4-Jan-2025 re-exam is a separate sitting and must not be matched to the 13-Dec-2024 key. 71st final key includes deleted-question rows and reasons.
- BSEB: official Matric/Inter model-paper pages are confirmed; a permanent official archive of historical board PYQs was not established in the current audit. Model paper, aggregator-hosted old-paper scan and original practice must remain three different categories.
- CSBC: official Advt. 01/2025 recruitment page confirmed; six Constable 2025 exam-date paper leads (16, 20, 23, 27, 30 July and 3 August) remain individually to validate against official PDFs.
- BPSSC: no official public PYQ archive confirmed in this audit; circulated SI papers remain memory-based unless a primary source is located.
- Detailed evidence and exact source links: `staging/BIHAR-RECRUITMENT-SOURCE-MATRIX.md`.

## Question-record inventory reconciliation
The repository currently tracks 186 records across distinct stores, not 186 verified PYQs:
- 60 legal QA source rows, pending legal primary-source review; not PYQs.
- 60 original BSEB practice MCQs; not copied PYQs and still require editorial review.
- 9 BSEB Physics candidate PYQ transcriptions; provenance/answer review pending.
- 57 competitive question transcriptions: 19 CTET Aug 2023 Paper I Set A and 38 BPSC 70th CCE 4-Jan-2025 re-exam Series I; answers were matched against official keys, but transcription fidelity and republication rights are still unresolved.
- Strict fully verified record count remains 0. A matched answer key does not by itself establish question-text fidelity or permission to republish.
- Bulk dataset imports remain 0; dataset size claims and source archive counts are never included in imported-record totals.


## Structured source inventory
- A 29-jurisdiction State PSC/Union Territory inventory is available at `staging/STATE-PSC-SOURCE-INVENTORY.csv` (verified file creation and 29 data rows). It records official archive URLs, paper availability status, answer-key routes, reuse-rights status and next validation notes. This is a source-discovery inventory, not a question import.

- Structural QA snapshot: `staging/QUESTION-DATA-QA-2026-12-28.md` — 66 existing JavaScript records checked for unique IDs, question/answer-index fields, option-index bounds and duplicate normalized text. Structural pass only; no claim of full verification or reuse rights.

## Original-practice authoring transparency
- The 60 original BSEB practice drafts in batches 001 and 002 were drafted with ChatGPT assistance and remain subject to human subject-expert review. Their files now record `authoringMethod` and `runtimeAIDependency:false` separately.
- This distinction preserves the project rule: the Exam Universe website/app must not call AI models, AI APIs or AI services at runtime. AI-assisted drafting does not mean an AI feature is installed in the platform. Do not label these drafts as verified until reviewed.

## State school board source coverage
- Detailed source audit: `staging/SCHOOL-BOARD-SOURCE-MATRIX.md`.
- Structured 12-board inventory: `staging/SCHOOL-BOARD-SOURCE-INVENTORY.csv`.
- Confirmed official actual-paper archives include MBOSE (Meghalaya), MBSE (Mizoram), ASSEB Div-I (Assam), RBSE (Rajasthan), MSBSHSE (Maharashtra) and DGE Tamil Nadu (visible 2016 question bank). Official model-only or sample sources include JAC, UPMSP, MPBSE, PSEB and UBSE. GSEB's Class 9–12 question bank is school-login restricted; no bypass or automated collection.
- No question text was imported by this audit. Model papers, actual past papers, question-bank access and entrance-exam papers remain separate categories.

- School-board source audit expanded to 16 boards, including Haryana BSEH old papers (Class X 2024–2026), Goa GBSHSE actual 2024 HSSC papers, Nagaland NBSE sample papers and Manipur BSEM (public archive not confirmed). Updated files: `staging/SCHOOL-BOARD-SOURCE-MATRIX.md` and `staging/SCHOOL-BOARD-SOURCE-INVENTORY.csv`.

- School-board inventory now covers 18 boards/education portals. Added KSEAB Karnataka official SSLC/II PUC paper routes and Kerala KITE/Samagra free Classes 1–12 question-bank/model resources, with model/assessment content kept separate from actual PYQs.

- School-board/education portal audit now covers 23 entries across 20+ state/UT boards and education departments. Added WBCHSE download centre, BSE Odisha official scoring-key evidence, CHSE Odisha question-bank lead, BIEAP question-paper route and Telangana DGE portal (no public archive confirmed).

- School-board and open-school inventory expanded to 26 entries. Added NIOS public previous-paper indexes (2012–2015 and October 2023 subject PDFs), CGBSE PARAKH 2025–26 models, and UPMSP subject-wise question banks. NIOS current centre-only password-protected exam papers remain excluded.

- Assam source audit now includes actual ASSEB Division-I HSLC papers (2024/2025 English, Maths, Social Science) plus SLRC Grade-IV 2024 Paper-I/II Sets A–F and Special Assam TET 2026 LPT/UPT Sets A–F, each with official final-key links. These are source leads only; no new questions imported.

## National exam authority inventory
- Structured 25-authority inventory: `staging/NATIONAL-EXAM-SOURCE-INVENTORY.csv`. It records central recruitment/entrance bodies, school boards and selected State PSCs, classifies actual papers vs sample/model vs answer-key-only/candidate-only sources, and flags reuse restrictions. It is a discovery inventory, not an import count.


- Latest school-board audit expansion (28 December 2026): Delhi DoE CBSE Main/Compartment paper mirror (2017–2020), HPBOSE official model-paper page (Classes 3–12), TBSE Class XII official model-paper PDF (2020–21), and JKBOSE official portal/model-question-bank leads. Delhi's mirrored CBSE papers must be deduplicated against CBSE; DoE practice papers, HPBOSE/TBSE models and JKBOSE question banks are not automatically actual PYQs. Detailed evidence is in `staging/SCHOOL-BOARD-SOURCE-MATRIX.md` and `staging/SCHOOL-BOARD-SOURCE-INVENTORY.csv`. No question text was imported by this discovery update.

- CISCE (ICSE/ISC) audit: official circulars confirm ICSE/ISC 2025 Main and Improvement question papers and ISC 2023 previous-paper navigation. 2026 specimen papers/answer keys are a separate model resource; individual paper PDF enumeration and rights review remain pending. See school-board source matrix and inventory.

- MPBSE update: official old-paper index `https://mpbse.nic.in/qpapers.htm` lists actual HSC Class X and HSSC Class XII paper-image collections for 2006 and 2007. This is distinct from the current 2026–27 model-paper page. Individual image links/subjects and rights review remain pending; year labels are not question records.

- NDLI discovery update: CGSOS Class X and XII previous-paper collections (2021–2023) identify Chhattisgarh State Open School as provider; COHSEM Class XII Improvement 2018 record identifies Manipur's Council of Higher Secondary Education as provider. CISCE NDLI collection extends ICSE/ISC subject-paper discovery to 2019–2024, with individual ICSE 2017 items. NDLI Open status is not republication permission; asset-level checks remain required.

- NBSE/GBSHSE update: NDLI confirms NBSE Class X and XII question-paper collections for 2021–2024, and Goa GBSHSE Class X/XII collections exposing sessions from 2018–2024. Individual paper assets, exact subject/session and item-level rights checks remain pending; NDLI Open status is not republication permission.

- NDLI item-level register added at `staging/NDLI-INDIVIDUAL-PAPER-LEADS.csv`: seven individual NBSE paper records are catalogued as discovery-only (not imported), plus collection leads for Mizoram MBSE and Meghalaya MBOSE. Corrected the provider attribution: NDLI `mbse_mizoram/mbse` is Mizoram MBSE, not Meghalaya MBOSE. BSEB's NDLI Class XII collection is model papers/syllabus, not actual PYQ, and is excluded from the PYQ bank.

- NBSE primary-source upgrade: official portal `https://nbsenl.edu.in/qn-bank/qp?page=1` lists 321 question-paper entries across seven pages (updated 10-12-2026), including Class VIII/IX phase exams, HSLC, Class XI and HSSLC. Individual PDF examples captured: English VIII 2025 Phase I Set 1 (16 pp) and English X 2026 Set 1 (105 pp). This is a paper-entry count, not a question count; direct reuse rights still require review.

- NIOS update: catalogued 17 official October 2023 Senior Secondary subject PDFs from the NIOS Bhubaneswar RC notice; details and direct URLs in `staging/NIOS-OCT-2023-SENIOR-SECONDARY-PAPERS.csv`. These are source-catalogued, not imported question records; rights review pending. QA warning: Patna RC's displayed 2012–2015 columns resolved to PDF filenames whose title/metadata suggests Oct 2020 papers, so those older-year labels are quarantined pending internal cover/session verification.

- AP/Maharashtra update: added `staging/AP-MAHARASHTRA-BOARD-PAPER-LEADS.csv` with nine official BIEAP Intermediate paper URL leads (2019, 2020, 2021) and four dated Maharashtra HSC index entries (Feb/July 2024–2025). The AP dynamic viewer did not yield readable PDF text; Maharashtra dated entries lack individual subject-PDF paths. These are source leads, not imported question records; verify paper covers and rights before ingestion.

- Odisha/WB audit: CHSE Odisha's website policy requires proper permission before reproducing its material, with attribution; no question text should be copied until written permission. Its 2025 question-pattern notice is not a paper. WBCHSE's official 2026 Urdu PDF says “Model Question Paper” internally and must remain model/practice, not PYQ; the 2025 centre-in-charge instructions are not an exam paper. No public WBCHSE annual actual-paper archive confirmed in this pass.

- Goa update: added three individual official actual-paper PDF links for HSSC 2025 Mathematics & Statistics H-4606, HSSC 2024 English Language-II H-4421 and SSC 2024 Mathematics S-2024 in `staging/GOA-BOARD-INDIVIDUAL-PAPERS.csv`. Telangana DGE historical paper archive route remains unconfirmed. UPMSP question-bank/model-paper resources remain segregated from actual PYQ unless year-specific past-paper provenance is verified.

- CBSE direct-link audit: added `staging/CBSE-INDIVIDUAL-PAPER-LEADS.csv` with three official 2026 ZIP endpoints (X Second Board Mathematics Standard; XII Main Physics and Mathematics) and one 2025 XII Physical Education Set 4 PDF. ZIP contents need extraction and set/code inventory; these are source leads, not imported question records. Keep main, compartment and Second Board distinct; rights review pending.

- CBSE/CISCE official archive audit (28 December 2026): resolved additional CBSE Class XII Main 2026 direct ZIP links for Biology, Chemistry and English Core; together with earlier Physics and Mathematics links, five subject ZIP leads are catalogued in `staging/CBSE-INDIVIDUAL-PAPER-LEADS.csv`. ZIP members are not yet inspected, so no individual set or question count is claimed. CISCE's official circular confirms ICSE/ISC 2025 Main and Improvement question papers and references ISC 2023 previous papers; direct subject PDF enumeration and rights review remain pending. Specimen papers remain separate from actual PYQs. No question text imported.

- CBSE historical index expansion (28 December 2026): the official index currently exposes regular Class X/XII papers for 2022, 2023, 2024, 2025 and 2026, plus separate compartment categories for 2022–2025 and Class X Second Board 2026. The index is not a question count; every class/session/subject/set still needs its own direct link, archive inspection and rights review. No questions imported.

- Bihar official source audit (29 December 2026): added a second BPSC direct official booklet lead (General Knowledge, series 16/A/PT-2025, 150 questions, 48 pages) to `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`, but exact exam/advertisement identity remains pending. BPSC's official question-booklet hub and FAQ are confirmed; its HTML table currently cannot be enumerated by the text reader. CSBC official notice confirms six Constable 2025 sittings (16/20/23/27/30 July and 3 August), but does not expose the question PDFs; do not count six exam dates as six papers. BPSSC permanent public PYQ archive remains unconfirmed. BSEB has one direct Class X 2025 Arabic (SIL) Set-II actual-paper lead; 2025 Prakrit/Music/Dance hits are explicitly model papers and stay separate. No new question text imported; rights review pending.

- BPSC archive expansion (29 December 2026): added three direct official paper leads to `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`: Head Master Competitive Examination code 26/HM/M-2023 (150 questions; advertisement/date mapping still needs full-cover verification), and 68th CCE Main General Studies-I and General Studies-II (codes 03/FH/CC/M-2023-02 and -03). These are Mains/descriptive booklets, not Prelims. Rights review and exact metadata validation pending; no question text imported.
- BPSC PDF-level follow-up: Head Master booklet code 26/HM/M-2023 verified as 48 printed pages and 150 questions; booklet itself does not state an exam date, so date remains unassigned. 68th CCE Main GS-I and GS-II direct PDFs verified as separate 3-hour, 300-mark descriptive papers. See `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`; no question text imported.


## Bihar direct-booklet audit addendum — 29 December 2026
- BPSC Head Teacher Advt. 25/2024 official paper lead is recorded in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`: 29-Jun-2024, code 06/HT/M-2024, Series E, 150 questions, 48 pages, GS Q1–75 and D.El.Ed. Q76–150. Rights review required; no question text imported.
- BPSC Head Master Advt. 26/2024 official release is linked by contemporaneous reporting to the legacy official URL https://www.bpsc.bih.nic.in/Notices/NB-2024-07-02-02.pdf; the file itself was not independently accessible in this pass. Keep as a lead pending primary PDF inspection and do not substitute third-party transcripts.
- BPSC's 2023 Head Master booklet code 26/HM/M-2023 is a different examination document; do not conflate it with Advt. 26/2024.
- CSBC's publicly indexed OMR specimens/instructions, including the 2025 100-question OMR, are not question papers. Six Constable 2025 dates remain six exam sittings; individual public question-booklet PDFs are not yet confirmed.
- Source leads, answer keys, dates and OMR specimens do not increase imported-question totals. No new question text imported.


## BSSC direct official booklet discovery — 29 December 2026
- Official BSSC Notice Board identifies the Junior Engineer Examination 2011 (Advt. 0411), held 25-09-2016, and three booklet uploads.
- Official booklet leads are now tracked in `staging/BSSC-INDIVIDUAL-PAPER-LEADS.csv`: General Studies/GK (100 Q, 20 pages, serial 312578), Civil Engineering (100 Q, 16 pages, serial 108418), and Mechanical Engineering (serial 203218; cover metadata pending).
- Important discrepancy: the official BSSC upload notice maps booklet code VIC22 to “Industrial Engineering”, but the official PDF at the linked Civil filename has a cover reading “Civil Engineering”. Keep this unresolved; do not silently relabel or import the content under an assumed subject.
- These are source leads only. Rights review is required and no question text has been imported. Official model answers, if located, must remain separate from booklet text and be matched by exact booklet serial.


### BSSC 2018 Utpad Rasayan Parikshak — direct paper/key leads
- Official BSSC notice confirms Advt. 18010116, exam date 19-08-2018, and model answers for booklet serials 500313 (GK) and 400313 (Chemistry).
- Official combined paper/key PDFs: `G.K & N.A_M.A.PDF` (General Knowledge & Numerical Ability, 150 questions) and `CHEMISTRY_M.A.PDF` (Chemistry, 150 questions). Exact links and booklet codes are in `staging/BSSC-INDIVIDUAL-PAPER-LEADS.csv`.
- Question booklet and model-answer sections must be split into separate source layers; answers must be mapped by exact booklet serial. Rights review required; no question text imported.


### BSSC Advt. 0111 limited clerk examination — three official subject booklets
- The official Notice Board records Hindi, General Knowledge and Mathematics test-booklet/model-answer uploads on 20-09-2018 for Advt. 0111.
- Direct official PDFs and exact metadata are recorded in `staging/BSSC-INDIVIDUAL-PAPER-LEADS.csv`. Hindi serial 100301 and GK serial 200329 are visible in official model-answer pages; Mathematics booklet serial remains OCR-unresolved.
- Upload date is not treated as exam date. Split question booklet and answer key; rights review required. No question text imported.


### BSSC Graduate Assistant Teacher 2016 — official booklet lead
- Advt. 01010116 General Studies booklet is linked at `https://bssc.bihar.gov.in/Advertisement/01010116-QB-GK.pdf`; catalogue metadata says 150 questions, Test Booklet 2016. Direct cover inspection remains pending.
- Matching official Hindi model-answer file `https://bssc.bihar.gov.in/Advertisement/01010116-MA-Hindi.pdf` identifies booklet 23537 and answers Q1–100. Keep the key separate and do not assume it matches the 150-question GS booklet without confirming booklet serial.
- Rights review required; no question text imported.


### BSSC Office Attendant 2024 and recruitment papers 2025 — official source leads
- Added official BSSC paper/key links for Office Attendant 8th-level (15-09-2024) and 10th-level (19-09-2024) (two separate papers), Office Attendant Advt. 02/2022 prelims 11-05-2025, Welfare Organiser/LDC Advt. 02/25, and Field Assistant Advt. 03/25.
- Exact PDF URLs and verification caveats are in `staging/BSSC-INDIVIDUAL-PAPER-LEADS.csv`. Office Attendant 2024 dates are confirmed by official BSSC notice dated 09-10-2024: 8th-level 15-09-2024, 10th-level 19-09-2024; direct cover serials remain pending. Welfare Organiser/LDC Advt. 02/25 exam date is confirmed as 29-06-2025 by official BSSC notice; official Set A key covers Q1–50; cover metadata remains pending. Field Assistant key covers Q1–150; reported 10-08-2025 date still needs cover confirmation.
- Official answer keys remain separate assets, matched by exact advertisement and set. No question text imported; rights review required.


### BSSC Office Attendant Mains 2026 — answer-key-only record
- Four official Set A–D answer keys exist for the 26-05-2026 Mains, each covering Q1–100. They are answer keys, not question papers; no official public question booklet located in this pass. Keep them separate and do not add any question count to the PYQ bank.


### CSBC Constable Advt. 01/2025 — sitting evidence is not paper evidence
- Official recruitment notice specifies 100 MCQs, 100 marks, 2 hours. Official written-exam result notice confirms six exam sittings on 16/20/23/27/30 July and 3 August 2025.
- Publicly indexed official documents reviewed include OMR specimen sheets/instructions only; no public question-booklet PDF or permanent public key was located in this pass. OMR templates and six sittings do not increase the PYQ question count.


### BPSC TRE 2023 model-booklet false positive excluded
- `NB-2023-07-11-05.pdf` (Secondary School Social Science Teacher) is a blank model/template with placeholder question numbers, not the actual exam paper. Exclude it from PYQ imports and counts.
- The BPSC Question Booklets web page currently renders an empty PDF selector / TablePress activation message, so the official archive remains incompletely enumerable.


### BSSC late-2026 access and postponed examinations
- Advt. 07/25 Stenographer CBT was held 01-12-2026. BSSC provided candidate-specific question/response/key access for roll-number + DOB logins only from 14–18 Dec 2026; objections cost ₹50 per question. This is not a public permanent paper archive and must not be bulk-scraped or redistributed.
- Advt. 03/25 Field Assistant Mains (scheduled 14-12-2026) and Advt. 08/25 Sports Trainer (scheduled 15-12-2026) were both postponed by official BSSC notices dated 08-12-2026. No completed exam paper is available for these postponed sittings.


### BPSC TRE 3.0 official paper collection — 26 direct PDFs catalogued
- An independent index of the BPSC Question Booklets page lists 52 TRE 3.0 paper entries. The collection register now has 26 direct official BPSC PDF URLs individually catalogued across Classes 1–5, 6–8, 9–10, 11–12 and the Class 6–10 Computer second sitting. This is not a complete 52-paper extraction.
- Paper metadata is tracked per class, subject and sitting; duplicate subjects across different classes are separate booklets. Direct links and current verification notes are in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`.
- Added the BPSC MDO Advt. 36/2025 General Knowledge paper (100 Q, booklet 12/KVPP/M-2025-01) and the 2023 Philosophy booklet (advertisement/class identity pending).
- No question text imported. BPSC content remains rights-review-only until reuse permission is confirmed.


### BPSC TRE 1.0 / TRE 2.0 official paper additions
- Added 20 direct BPSC TRE 1.0 subject-paper leads for Classes 09–10 and 11–12, plus the primary-school GS Paper-2 first-sitting paper.
- Added TRE 2.0 Advt. 27/2023 Class 06–08 Mathematics & Science (09-12-2023) and Class 01–05 Language & General Studies (14-12-2023).
- The BPSC register now distinguishes TRE 1.0, TRE 2.0 and TRE 3.0 by advertisement, class, subject, date and booklet code where verified. Direct PDF URLs are in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`.
- The 99-paper 2023 catalogue is not fully extracted. No question text imported; rights review remains mandatory.


### BPSC Assistant Engineer 2024–2025 — 18 official objective papers
- Added eight Advt. 32/2024 and 33/2024 PHED booklets (common Papers I–IV, Civil V–VI, Mechanical V–VI; exam window 18–19 Dec 2024).
- Added ten Advt. 29/2025–31/2025 booklets (common Papers I–IV, Civil V–VI, Mechanical V–VI, Electrical V–VI; exam dates 17–19 Jul 2025).
- All are 50-question objective booklets. Exact official PDF links, booklet codes, series, serials, page counts and date confidence are tracked in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`.
- These are source records only; no question text imported. Rights review remains mandatory.


### BPSC MDO Advt. 36/2025 — both official papers
- Added the separate Mineral Policy and Related Acts, Rules and Regulations paper (code 12/KVPP/M-2025-04, serial 2110629, 100 questions, 32 pages) alongside the existing General Knowledge paper (12/KVPP/M-2025-01).
- Both are from the 09-08-2025 MDO examination; keep their official final keys separate by subject and set.


### BPSC answer-key-only exclusions
- DSO/Assistant Director Advt. 38/2025 Prelims has official General Studies keys for Sets I–L (150 answer positions) for 03-08-2025, but no public official question booklet was located in this pass. Do not count key positions as questions.
- 71st CCE Mains 2026 question papers were not located in the official public archive search; keep the archive gap visible.


### BPSC 69th CCE Mains official papers
- Added General Studies-I (04-01-2024), General Studies-II (05-01-2024) and seven optional papers (Anthropology, Political Science & IR, Management, Public Administration, Urdu, Philosophy, Sociology) from direct official BPSC PDFs.
- Optional papers are dated 20-01-2024 and have verified booklet codes/serials, question counts and page counts in the BPSC lead CSV.
- These are Mains papers; no public official 69th Prelims question booklet was found in this pass.


### BPSC 69th CCE Mains — 18 optional papers and specialist subjects
- The official BPSC register now contains 18 optional papers (Anthropology, Botany, Commerce & Accountancy, Economics, Electrical Engineering, Geology, Geography, History, Law, Labour & Social Welfare, Management, Mathematics, Mechanical Engineering, Philosophy, Political Science & IR, Public Administration, Sociology, Urdu), plus General Hindi and GS-I/II.
- Added separate CDPO Psychology (20-01-2024) and Financial Administrative Officer Economics/Statistics (21-01-2024) papers. These are not to be merged with the standard CCE optional set.
- Essay and 69th CCE Prelims question booklets remain unlocated; keep as gaps. Exact official URLs and metadata are in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`.


### BPSC 69th CCE Mains — 22 optional subjects catalogued
- The BPSC lead register now contains 22 distinct 69th CCE optional papers plus General Hindi and GS-I/II. Added Psychology, Physics, Statistics and Zoology with official booklet codes; all four are 100-question / 32-page papers.
- The 22-subject list is a partial official-paper extraction, not a claim that every BPSC optional subject is present.


### BPSC lead-register integrity checkpoint
- The BPSC individual-paper lead register has 201 data rows and 201 unique official PDF URLs after deduplication. This is not 107 imported questions or verified question records; question text has not been imported in this source-audit pass.
- Coverage and pending identity/rights checks remain recorded in the BPSC source matrix and individual lead CSV.


### BPSC 32nd Bihar Judicial Services — 12 official paper leads
- Added two Prelims papers (General Studies and Law) and ten Mains papers (five compulsory + five optional law papers) from direct official BPSC PDFs.
- Prelims date 04-06-2023; Mains window 25–29 Nov 2023. Mains paper codes, marks, page counts and optional-paper structure are in the BPSC lead CSV.
- No question text imported; rights review required.


### BPSC 70th CCE Mains — 28 direct official paper leads
- The 70th CCE Mains catalogue lists 42 paper entries; 28 direct BPSC PDF URLs are now individually recorded, with 14 entries still unresolved.
- Added six more CCE optional papers (Mechanical Engineering, Philosophy, Physics, Psychology, Sociology, Statistics) and separate CDPO Psychology/Labour papers. Keep CCE optional subjects distinct from CDPO and FAO specialist papers.
- Core paper dates and optional/specialist dates are recorded in the BPSC CSV; no question text imported and rights review required.


### BPSC 70th CCE-linked FAO papers — all three subjects
- Added FAO Economics (code 44), Mathematics (code 45) and Statistics (code 46), each 3h/300 marks, exam 30-04-2025, with official serials recorded.
- Added regular CCE optional Zoology (code 28, 100 questions, 24 pages). Keep it distinct from the FAO specialist papers.
- The 70th CCE official catalogue has all 44 direct BPSC PDFs catalogued: two Prelims sittings, four compulsory Mains papers, 31 optional subjects and seven FAO/CDPO specialist papers.


### BPSC 70th CCE Mains — language optional papers
- Added Sanskrit, Pali and Maithili Language & Literature official papers (codes 33, 36 and 37 respectively), each with 100 questions and 29-04-2025 optional-paper date.
- The 70th CCE paper index is now complete at 44 direct official PDFs: two Prelims, four compulsory Mains, 31 optional and seven FAO/CDPO specialist papers.


### BPSC 71st CCE — 38 official papers catalogued
- Added the official 71st Prelims General Studies paper (13-09-2025) and all 37 Mains PDFs: 29 optional subjects, four compulsory papers and four FAO specialist papers.
- Mains dates: 25-04-2026 General Hindi/Essay; 27-04-2026 GS-I; 28-04-2026 GS-II; 29-04-2026 optional subjects; 30-04-2026 FAO papers.
- Question text has not been imported; direct PDF leads and page counts are recorded in the BPSC lead CSV, with rights review still required.

### BPSC Assistant Engineer official paper register expanded
- Added one additional direct official PDF, General English Paper I, to the combined AE Advt. 29/2025–31/2025 register; existing 2025 common/branch-specific papers are catalogued separately.
- Individual paper codes, booklet series, serials, question counts, printed pages and date confidence are recorded in `staging/BPSC-INDIVIDUAL-PAPER-LEADS.csv`. The 2025 common-paper date for General English remains pending exact shift cross-check.
- No question text imported; reuse rights must be cleared before republication.



### BPSC Assistant Engineer Civil 2022 official-paper leads
- Added four official BPSC PDFs for Advt. 07/2020: General English I, General Hindi II, General Studies III and Civil Engineering VI. All are cover-inspected, each contains 50 questions; booklet serials and printed page counts are in `BPSC-INDIVIDUAL-PAPER-LEADS.csv`.
- The exact exam date remains blank until independently confirmed. Keep Paper V and VI separate. No question text imported; rights review pending.


- Added Advt. 07/2020 Assistant Engineer Civil General Engineering Science Paper IV (14-10-2022), cover-checked: code 27/AE/C/M-2022-4, serial 102101, 50 questions, 12 pages. Official final revised key notice confirms the date. Rights review remains pending.


### CSBC Driver Constable Advt. 02/2025
- Official notice confirms a single written exam sitting on 10-12-2025, 12:00–14:00. Its appendix is a specimen OMR answer sheet, not an exam paper; no public permanent official question booklet or key was located in the official archive search.
- Do not count the specimen OMR as question-bank content.


### BPSSC Police SI source audit
- Advt. 02/2023 and 05/2025 official notice trails were reviewed. They expose exam schedules, admit-card/centre lists, results and specimen OMR instructions, but no public permanent question-booklet PDF or official answer-key PDF was found in this pass.
- Specimen OMR sheets and candidate marks/results are not question papers. Third-party circulated scans remain excluded until primary official provenance is established.


### BSEB source reclassification and one separate official coaching paper
- The 2025 Class X Arabic (SIL) PDF previously treated as an actual paper is in fact a handwritten candidate answer/response script, not a clean question booklet. It is now excluded from PYQ question-paper counts.
- A separate official BSEB Free Coaching Programme JEE entrance booklet from December 2025 is catalogued: Class 11, Set A, code 3333-X, serial 3333-003461, 100 questions, 3 hours, 52 pages, Physics/Chemistry/Mathematics/Mental Ability. This is a coaching-admission test, not an annual Matric/Intermediate board paper. The scan has handwritten ticks/annotations and the booklet states COPYRIGHT RESERVED; answers require independent review and question-text republication requires rights clearance.


- BSEB coaching portal's 2027–2029 JEE/NEET admission page lists 27-12-2026 as a tentative exam date and admit-card access, but no official post-exam question booklet or answer key was located in the latest indexed snapshot. Keep this as a pending lead, not a paper record.


### BPSC combined Assistant Engineer 2022 papers
- Added eight official BPSC PDFs: common Papers I–IV (English, Hindi, GS, General Engineering Science) plus Mechanical V/VI and Electrical V/VI. All contain 50 questions; page counts, booklet series and serials are recorded in the BPSC register.
- Official revised key evidence confirms Paper IV exam date 14-10-2022. Dates for common Papers I–III and branch-specific papers remain unconfirmed; mechanical/electrical advertisement mapping remains pending.
- Keep these distinct from the 2022 Civil-only AE paper series. No question text imported; rights review required.


### BSSC Office Attendant Advt. 02/2022 Mains — 26-05-2026
- Official Set A–D ideal-answer PDFs, each covering 100 questions, are catalogued as answer-key-only assets. The exam date is confirmed by the official objection form.
- No public official question booklet was located. Do not count answer-key entries as question records or reconstruct missing question text.


### CSBC archive audit extended through 2026
- Added source-coverage notes for Bihar Police Constable Advt. 01/2023 (six Aug 2024 sittings), Prohibition Constable Advt. 02/2022 (14-05-2023), Prohibition Constable Advt. 02/2021 (27-02-2022), combined Advt. 03/2025, and Constable Advt. 01/2026 / 02/2026.
- Official archives confirm completed written examinations/results, but no public official question booklet or answer-key PDFs were found in the indexed records reviewed. Admit-card notices, OMR templates, centre lists and results remain excluded from question counts.


- CSBC Prohibition Constable Advt. 01/2022 is a separate 76-vacancy cycle with written exam on 16-10-2022; official result notices follow 28-10-2022. No public question booklet or official key located. Do not merge it with Advt. 02/2022.


## Original BSEB practice batch 003 — staging only
- File: `question-import-batches/bseb-2027-practice-set-003.json`
- 40 original MCQs: 10 Class 10 Hindi, 10 Class 10 English, 10 Class 12 Mathematics and 10 Class 12 Economics.
- Each record has a stable ID, chapter, options, answer index, explanation, source label and `historicalPYQClaim:false`. This is original practice, not actual PYQ or official model-paper transcription.
- Drafting was assistant-assisted; Exam Universe has no runtime AI/API dependency. All 40 records require human subject-expert and syllabus review before release.
- Import manifest updated: 226 total staged records, 0 strictly verified, 60 published/learner-facing records from existing project, 166 pending review. The 40 new records are staging-only and not published.


## Original BSEB practice batch 004 — staging only
- File: `question-import-batches/bseb-2027-practice-set-004.json`
- 40 original MCQs: 10 Class 10 Science, 10 Class 12 Physics, 10 Class 12 Chemistry and 10 Class 12 Biology.
- Records use unique IDs, chapter labels, four options, answer indices, explanations, original-practice source type and `historicalPYQClaim:false`.
- Drafting was assistant-assisted; Exam Universe has no runtime AI/API dependency. Human subject-expert and syllabus review is required before publication.
- Updated tracked total: 266 records staged; 0 strictly verified; 60 published records from existing project; 206 pending review. Batch 004 remains staging-only.


## Original BSEB practice batch 005 — staging only
- File: `question-import-batches/bseb-2027-practice-set-005.json`
- 40 original MCQs: 10 Class 10 Mathematics, 10 Class 12 Accountancy, 10 Class 12 History and 10 Class 12 Geography.
- Each record carries an original-practice source type, stable ID, four options, answer index, explanation and `historicalPYQClaim:false`.
- Drafting was assistant-assisted; no runtime AI/API dependency is introduced into Exam Universe. Human subject-expert and syllabus review is required before release.
- Updated collection totals: 306 staged, 0 strictly verified, 60 existing published records, 246 pending review. Batch 005 remains staging-only.


## Original BSEB practice batch 006 — staging only
- File: `question-import-batches/bseb-2027-practice-set-006.json`
- 40 original MCQs: 10 Class 10 Hindi, 10 Class 12 Economics, 10 Class 12 English and 10 Class 12 Sociology.
- Each record has a unique ID, four options, answer index, explanation and `historicalPYQClaim:false`; structural checks passed.
- Drafting was assistant-assisted; the platform has no runtime AI/API dependency. Subject-expert and current-syllabus review remains mandatory.
- Collection totals now: 346 staged, 0 strictly verified, 60 existing published records, 286 pending review. Batch 006 is staging-only.


## Original BSEB practice batch 007 — staging only
- File: `question-import-batches/bseb-2027-practice-set-007.json`
- 40 original Class 12 MCQs: 10 each for Political Science, Business Studies, Psychology and Hindi.
- Each record has a unique ID, four options, answer index, explanation and `historicalPYQClaim:false`.
- Drafting was assistant-assisted; Exam Universe has no runtime AI/API dependency. Subject-expert and current-syllabus review is mandatory before release.
- Updated tracked total: 386 staged, 0 strictly verified, 60 existing published records, 326 pending review. Batch 007 remains staging-only.


## Zero-dependency structural validator
- Script: `scripts/validate-question-imports.js`
- Run with Node.js: `node scripts/validate-question-imports.js`
- Checks manifest/file record-count agreement, JSON/JSONL parsing, stable-ID duplicates, exact duplicate-question warnings, MCQ option count and answer-index range.
- The script deliberately skips non-JSON JavaScript bank files and reports them. It is structural QA only; it does not prove factual correctness, answer-key correctness, PYQ provenance, source fidelity or republication rights.


## Original BSEB practice batch 008 — staging only
- File: `question-import-batches/bseb-2027-practice-set-008.json`
- 40 original MCQs: 10 each for Class 10 English, Class 10 Hindi, Class 12 Physics and Class 12 Chemistry.
- Unique IDs and non-duplicate question stems were checked across the practice batches; answer-index and four-option structure checks pass.
- Drafting was assistant-assisted; Exam Universe has no runtime AI/API dependency. Subject-expert and current-syllabus review remains mandatory.
- Updated tracked total: 426 staged, 0 strictly verified, 60 existing published records, 366 pending review. Batch 008 remains staging-only.


## Original BSEB practice batch 009 — staging only
- File: `question-import-batches/bseb-2027-practice-set-009.json`
- 40 original Class 12 MCQs: 10 each for Political Science, Business Studies, Psychology and Geography.
- Stable IDs, four-option structure and answer indexes are present. Drafting was assistant-assisted; Exam Universe itself has no runtime AI/API dependency.
- Human subject-expert and current-syllabus review remains mandatory. Batch 009 is not published and contains no PYQ claim.
- Updated tracked total: 466 staged, 0 strictly verified, 60 existing published records, 406 pending review.


## Original BSEB practice batch 010 — staging only
- File: `question-import-batches/bseb-2027-practice-set-010.json`
- 40 original Class 12 MCQs: 20 Mathematics and 20 Physics.
- Unique IDs, four-option structure, answer indexes and duplicate-question checks pass across all ten original-practice batches.
- Drafting was assistant-assisted; Exam Universe itself has no runtime AI/API dependency. Human subject-expert and syllabus review is mandatory.
- Updated tracked total: 506 staged, 0 strictly verified, 60 existing published records, 446 pending review. Batch 010 remains staging-only.


## Original BSEB practice batch 011 — staging only
- File: `question-import-batches/bseb-2027-practice-set-011.json`
- 40 original Class 12 MCQs: 10 each for English, Hindi, Economics and Sociology.
- Across the eleven original-practice batches, stable IDs, four-option structures and answer indexes pass structural checks; no duplicate question stems were found.
- Drafting was assistant-assisted; Exam Universe has no runtime AI/API dependency. Human subject-expert and current-syllabus review remains mandatory.
- Updated tracked total: 546 staged, 0 strictly verified, 60 existing published records, 486 pending review. Batch 011 remains staging-only.


## Original BSEB practice batch 012 — staging only
- File: `question-import-batches/bseb-2027-practice-set-012.json`
- 40 original MCQs: 10 Class 10 Science, 10 Class 10 Social Science, 10 Class 12 Chemistry and 10 Class 12 Biology.
- Structural QA across all twelve original-practice batches confirms 460 original practice records, unique IDs, four options and valid answer indexes; no duplicate question stems found.
- Drafting was assistant-assisted; Exam Universe has no runtime AI/API dependency. Human subject-expert and current-syllabus review remains mandatory.
- Updated tracked total: 586 staged, 0 strictly verified, 60 existing published records, 526 pending review. Batch 012 remains staging-only.


### BPSC 69th CCE Prelims 2023 — key-only
- Official provisional and final GS answer keys exist for the 30-09-2023 sitting, covering Series A–D. No direct official question booklet was located in this pass.
- Keep both key PDFs as answer-key assets only; they do not increase question-bank record counts.


## Original BSEB practice batch 013 — staging only
- File: `question-import-batches/bseb-2027-practice-set-013.json`
- 40 original MCQs: 10 Class 10 Science, 10 Class 10 Social Science, 10 Class 12 Chemistry and 10 Class 12 Biology.
- Structural QA across all sixteen original-practice batches confirms 620 original practice records, unique IDs, four options and valid answer indexes; no duplicate question stems found.
- Drafting was assistant-assisted; Exam Universe has no runtime AI/API dependency. Human subject-expert and current-syllabus review remains mandatory.
- Updated tracked total: 666 staged, 0 strictly verified, 60 existing published records, 606 pending review. Batch 013 remains staging-only.


## Original BSEB practice batch 014 — staging only
- File: `question-import-batches/bseb-2027-practice-set-014.json`
- 40 original MCQs: 10 Class 10 Mathematics, 10 Class 10 English, 10 Class 12 Physics and 10 Class 12 Geography.
- Structural QA across all fourteen original-practice batches confirms 540 records, 540 unique IDs, four options per record, valid answer indexes, explanations present, and no duplicate question stems.
- Seven repeated stems detected during QA were replaced before finalizing this batch.
- Drafting was ChatGPT-assisted; Exam Universe has no runtime AI/API dependency. Human subject-expert and current BSEB syllabus review remains mandatory.
- Updated tracked total: 666 staged, 0 strictly verified, 60 existing published records, 606 pending review. Batch 014 remains staging-only; no live-site deployment.


## Original BSEB practice batch 015 — staging only
- File: `question-import-batches/bseb-2027-practice-set-015.json`
- 40 original MCQs: 10 Class 10 Social Science, 10 Class 12 Economics, 10 Class 10 Hindi and 10 Class 12 Biology.
- Structural QA across all fifteen original-practice batches confirms 580 records, 580 unique IDs, four options per record, valid answer indexes, explanations present, and no duplicate question stems.
- Twelve repeated stems detected during QA were replaced before finalizing this batch.
- Drafting was ChatGPT-assisted; Exam Universe has no runtime AI/API dependency. Human subject-expert and current BSEB syllabus review remains mandatory.
- Updated tracked total: 706 staged, 0 strictly verified, 60 existing published records, 646 pending review. Batch 015 remains staging-only; no live-site deployment.


## Original BSEB practice batch 016 — staging only
- File: `question-import-batches/bseb-2027-practice-set-016.json`
- 40 original MCQs: 10 Class 10 Mathematics, 10 Class 10 Science, 10 Class 12 Chemistry and 10 Class 12 Sociology.
- Structural QA across all sixteen original-practice batches confirms 620 records, 620 unique IDs, four options per record, valid answer indexes, explanations present, and no duplicate question stems.
- Two repeated stems detected during QA were replaced before finalizing this batch.
- Drafting was ChatGPT-assisted; Exam Universe has no runtime AI/API dependency. Human subject-expert and current BSEB syllabus review remains mandatory.
- Updated tracked total: 746 staged, 0 strictly verified, 60 existing published records, 686 pending review. Batch 016 remains staging-only; no live-site deployment.
