# Exam Universe

Bilingual (Hindi and English), mobile-first exam preparation website.

## Project constraints and targets

- **Feature target:** 2,100 planned features, now split into a 300-entry core registry and an 1,800-entry expansion registry. Roadmap entries are not claims of implementation. See [core roadmap](docs/FEATURE-ROADMAP-300.md) and [features 301–2,100](docs/FEATURE-ROADMAP-301-2100.md).
- **Question-bank target:** 30,000,000 (3 crore) actual question records, built and published in verified batches.
- **AI-free runtime:** no AI features, AI APIs, or AI-dependent services in the platform.
- **Budget:** ₹0 only. Do not add paid APIs, subscriptions, hosting, domains, SMS/OTP, or services with hidden or uncertain future fees.
- **Content integrity:** keep verified previous-year questions, official model-paper questions, and original practice questions in separate categories. Never label an original practice question as a PYQ.
- **Source and rights checks:** retain exam/year/source provenance; do not republish third-party paper text unless reuse permission or a suitable licence is confirmed.
- **Delivery order:** finish and test the website first; package an Android APK only afterward.

## Question-bank workflow (mandatory order)

1. **Collect first:** gather the full target of 30,000,000 actual question records in a separate staging area. Track source, licence and provenance; catalogue entries and claimed dataset totals do not count.
2. **Test second:** only after collection is complete, validate schema, duplicates, rights, answer keys and editorial quality across the collection.
3. **Import in batches last:** after testing, move only approved records into immutable batches for publication. Do not start batch imports before the collection and testing phases are complete.

## Later batch-import tools

- [Question batch import rules](data/batches/README.md)
- [Question schema](data/question.schema.json)
- [CSV import template](data/question-import-template.csv)
- [Question record validator](scripts/validate-questions.mjs)
- [SHA-256 batch manifest builder](scripts/build-question-manifest.mjs)
- [3-crore question-bank architecture](docs/QUESTION-BANK-30-MILLION-PLAN.md)

Question counts must be based on actual parsed records. Candidate dataset totals, paper links, source catalogues and unreviewed drafts are not imported questions. The automated manifest is a counting aid, not a substitute for editorial, answer-key or rights review.

## Initial website foundation

- Responsive home page
- Hindi / English language toggle
- Exam discovery cards: Bihar Board 10th/12th, BPSC, SSC, Railway, Banking, UPSC and CTET
- Exam search
- Starter practice questions with answer feedback and explanations
- Timed 10-question mock test with navigation, countdown, +1/−0.25 scoring and result summary
- Basic service-worker caching for the website shell after first successful load

## Current status

This is the first website foundation, not a completed exam platform. Student accounts, cloud database, admin panel, verified previous-year papers, full 3-crore-question bank, expanded timed mock tests, OMR answer sheet, rankings, and APK packaging are not implemented yet. The 2,100-feature target is a roadmap target, not a claim that 300 features are already built.

## Run

Open `index.html` in a browser. Service-worker offline caching requires HTTPS (for example GitHub Pages) or localhost.

## Roadmap

1. Stabilize the bilingual website foundation and navigation.
2. Build a lawful, source-tracked question import and review workflow.
3. Grow the question bank in audited batches toward 30,000,000 records; publish only records that pass the applicable review.
4. Implement and test the 2,100-feature scope in practical phases, prioritizing offline-capable and static/local features.
5. Add accounts, admin tools, backups, and other server-dependent capabilities only if a genuinely free and sustainable option exists; otherwise omit or defer them.
6. Complete security, accessibility, mobile, and offline testing.
7. Package the Android APK only after the website is stable.

Do not count source catalogue entries, paper links, candidate datasets, or unreviewed records as published questions. Never claim a feature, question count, permission, deployment, or test result without evidence.
