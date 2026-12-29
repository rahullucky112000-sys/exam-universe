#!/usr/bin/env node
/**
 * Dependency-free validation for Exam Universe question-bank JSON / JSONL.
 * Usage: node scripts/validate-questions.mjs path/to/questions.json
 * JSON may be an array or { "questions": [...] }; JSONL is one record per line.
 */
import { readFile } from "node:fs/promises";
import { extname } from "node:path";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/validate-questions.mjs <questions.json|questions.jsonl>");
  process.exit(2);
}
const raw = await readFile(file, "utf8");
let rows;
if (extname(file).toLowerCase() === ".jsonl") {
  rows = raw.split(/\r?\n/).filter(line => line.trim()).map((line, i) => {
    try { return JSON.parse(line); }
    catch { throw new Error(`Invalid JSON on line ${i + 1}`); }
  });
} else {
  const parsed = JSON.parse(raw);
  rows = Array.isArray(parsed) ? parsed : parsed.questions;
}
if (!Array.isArray(rows)) throw new Error("Input must be an array or an object with a questions array.");

const categories = new Set(["verified_pyq", "official_model_paper", "original_practice"]);
const types = new Set(["mcq", "multiple_select", "true_false", "fill_blank", "short_answer", "long_answer", "match", "assertion_reason", "passage", "diagram_reference"]);
const reviews = new Set(["draft", "needs_review", "answer_checked", "fully_verified", "published", "rejected"]);
const rights = new Set(["not_assessed", "permission_required", "permission_confirmed", "open_license", "public_domain_confirmed", "original_content", "do_not_republish"]);
const ids = new Set();
const questions = new Set();
const errors = [];
const norm = value => String(value ?? "").normalize("NFKC").toLocaleLowerCase().replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
rows.forEach((q, i) => {
  const at = `record ${i + 1}`;
  if (!q || typeof q !== "object" || Array.isArray(q)) { errors.push(`${at}: must be an object`); return; }
  for (const key of ["id", "category", "question", "language", "exam", "subject", "questionType", "answer", "reviewStatus", "rightsStatus"]) {
    if (q[key] === undefined || q[key] === null || q[key] === "") errors.push(`${at}: missing ${key}`);
  }
  if (typeof q.id === "string") {
    if (ids.has(q.id)) errors.push(`${at}: duplicate id ${q.id}`);
    ids.add(q.id);
  }
  if (!categories.has(q.category)) errors.push(`${at}: invalid category`);
  if (!types.has(q.questionType)) errors.push(`${at}: invalid questionType`);
  if (!reviews.has(q.reviewStatus)) errors.push(`${at}: invalid reviewStatus`);
  if (!rights.has(q.rightsStatus)) errors.push(`${at}: invalid rightsStatus`);
  if (typeof q.question !== "string" || q.question.trim().length < 5) errors.push(`${at}: question text is too short`);
  const key = norm(q.question);
  if (key && questions.has(key)) errors.push(`${at}: duplicate normalized question text`);
  if (key) questions.add(key);
  if (!q.exam || typeof q.exam !== "object" || typeof q.exam.name !== "string" || !q.exam.name.trim()) errors.push(`${at}: exam.name is required`);
  if (q.category === "verified_pyq" && (!Number.isInteger(q.exam?.year) || !q.source?.url)) errors.push(`${at}: verified PYQ requires exam.year and source.url`);
  if (q.category === "original_practice" && !["original_content", "permission_confirmed", "open_license", "public_domain_confirmed"].includes(q.rightsStatus)) errors.push(`${at}: original practice must have an explicit reusable rightsStatus`);
  if (q.questionType === "mcq" || q.questionType === "multiple_select" || q.questionType === "true_false") {
    if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`${at}: options array needs at least two entries`);
    const answer = q.answer?.value;
    const indices = Array.isArray(answer) ? answer : [answer];
    if (indices.some(v => !Number.isInteger(v) || v < 0 || v >= (q.options?.length ?? 0))) errors.push(`${at}: answer index is outside options`);
  }
  if (q.reviewStatus === "published" && q.rightsStatus === "do_not_republish") errors.push(`${at}: do_not_republish record cannot be published`);
});
console.log(`Checked ${rows.length} records; ${errors.length} issue(s).`);
if (errors.length) {
  for (const error of errors.slice(0, 100)) console.error(" - " + error);
  if (errors.length > 100) console.error(` ... and ${errors.length - 100} more`);
  process.exit(1);
}
