/* Exam Universe: source registry for non-Bihar-Board competitive exams.
   This is a source/inventory manifest, not a claim that question papers have been imported.
   Keep official PYQ, memory-based reconstructions, model papers and original practice distinct. */
window.EU_OTHER_EXAM_SOURCES = [
 {id:"CSBC",group:"bihar",name:"Bihar Police / CSBC",officialUrl:"https://csbc.bihar.gov.in/",paperPolicy:"Check recruitment notices; official public PYQ archive not confirmed in this pass.",importStatus:"not_imported",verifiedQuestionCount:0},
 {id:"BPSC",group:"bihar",name:"BPSC",officialUrl:"https://bpsc.bihar.gov.in/",faqUrl:"https://bpsc.bihar.gov.in/faqs/",questionBookletsUrl:"https://bpsc.bihar.gov.in/question-booklets/",paperPolicy:"Official FAQ says question booklets are available under Examination.",importStatus:"source_found_not_imported",verifiedQuestionCount:0},
 {id:"BPSSC",group:"bihar",name:"BPSSC",officialUrl:"https://bpssc.bihar.gov.in/",paperPolicy:"Verify each recruitment's official paper and answer-key availability.",importStatus:"not_imported",verifiedQuestionCount:0},
 {id:"BSSC",group:"bihar",name:"BSSC",officialUrl:"https://bssc.bihar.gov.in/",paperPolicy:"Verify each recruitment's official paper and answer-key availability.",importStatus:"not_imported",verifiedQuestionCount:0},
 {id:"UPSC",group:"national",name:"UPSC",officialUrl:"https://www.upsc.gov.in/exam-documents/question-papers",archiveUrl:"https://www.upsc.gov.in/archived-exam-documents/question-papers/",paperPolicy:"Official current and archived question-paper listings available.",importStatus:"source_found_not_imported",verifiedQuestionCount:0},
 {id:"SSC",group:"national",name:"SSC",officialUrl:"https://ssc.gov.in/for-candidates/previous-year-question-paper",paperPolicy:"Use official candidate question-paper/response access and published notices; capture shift/date carefully.",importStatus:"source_found_not_imported",verifiedQuestionCount:0},
 {id:"RRB",group:"national",name:"Railway RRB",officialUrl:"https://www.rrbcdg.gov.in/",paperPolicy:"Regional RRB notices and time-limited response/answer-key windows; confirm exact region and CEN.",importStatus:"not_imported",verifiedQuestionCount:0},
 {id:"CTET",group:"teaching",name:"CTET",officialUrl:"https://ctet.nic.in/archive/",sessions:["Feb 2026","Dec 2024","July 2024","January 2024","August 2023","December 2022","December 2021","January 2021","December 2019","July 2019","December 2018"],paperPolicy:"Official archive lists previous-year Paper I/II question papers and final answer keys.",importStatus:"source_found_not_imported",verifiedQuestionCount:0},
 {id:"STET",group:"teaching",name:"Bihar STET / Teacher",officialUrl:"https://biharboardonline.com/",paperPolicy:"Verify BSEB/BPSC authority, paper, subject and cycle separately.",importStatus:"not_imported",verifiedQuestionCount:0},
 {id:"IBPS",group:"banking",name:"IBPS",officialUrl:"https://www.ibps.in/faq/",paperPolicy:"IBPS FAQ says it does not provide question paper, answer key or answer-sheet copy; label external recall material memory-based only.",importStatus:"official_paper_not_provided",verifiedQuestionCount:0},
 {id:"SBI",group:"banking",name:"SBI PO / Clerk",officialUrl:"https://sbi.bank.in/web/careers",paperPolicy:"SBI FAQ says question papers and answer keys are not provided; use official handouts and original practice, not false PYQs.",importStatus:"official_paper_not_provided",verifiedQuestionCount:0}
];
window.EU_QUESTION_RECORD_SCHEMA = {
 id:"unique-stable-id", examId:"CSBC|BPSC|UPSC|SSC|RRB|CTET|...", examName:"exact recruitment/exam name",
 year:0, examDate:"YYYY-MM-DD|null", shift:"exact shift or null", setCode:"A/B/C/D or exact code|null",
 paper:"Prelims/Tier-I/Paper-I/etc", subject:"subject", chapter:"chapter", topic:"topic",
 language:"hi|en|other", questionType:"mcq|multi_select|short|long|numerical",
 question:"exact transcribed question", options:[], correctAnswer:"verified answer or null",
 explanation:"reviewed explanation", marks:0, negativeMarks:0,
 sourceType:"official_question_paper|official_model_paper|memory_based|exam_universe_practice",
 sourceUrl:"direct source URL", answerKeyUrl:"official key URL or null",
 sourceLabel:"publisher/document label", status:"verified|needs_review|hold",
 duplicateGroupId:"stable duplicate cluster or null", featureTags:["pyq","chapter-wise","practice"],
 reviewedBy:"reviewer identifier or null", reviewNote:"notes"
};