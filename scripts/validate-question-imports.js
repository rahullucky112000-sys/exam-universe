#!/usr/bin/env node
'use strict';

// Zero-dependency structural QA for staged question imports.
// This checks shape, IDs, answer indexes and manifest arithmetic only.
// It does NOT verify factual correctness, PYQ provenance or republication rights.

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const manifestPath = path.join(root, 'question-import-manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const errors = [];
const warnings = [];
const seenIds = new Map();
const seenQuestions = new Map();
let inspectedRecords = 0;
let skippedFiles = 0;

function normalizeQuestion(value) {
  return String(value || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function inspectRecord(record, batch, lineNumber) {
  inspectedRecords += 1;
  const where = batch.batchId + (lineNumber ? ':' + lineNumber : '');

  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    errors.push(where + ': record is not an object');
    return;
  }

  if (record.id) {
    if (seenIds.has(record.id)) {
      errors.push(where + ': duplicate record ID ' + record.id + ' (first seen in ' + seenIds.get(record.id) + ')');
    } else {
      seenIds.set(record.id, where);
    }
  } else {
    warnings.push(where + ': missing stable record ID');
  }

  const question = record.question ?? record.q;
  if (typeof question !== 'string' || !question.trim()) {
    errors.push(where + ': missing question text');
  } else {
    const normalized = normalizeQuestion(question);
    if (seenQuestions.has(normalized)) {
      warnings.push(where + ': duplicate question text (first seen in ' + seenQuestions.get(normalized) + ')');
    } else {
      seenQuestions.set(normalized, where);
    }
  }

  const options = record.options ?? record.o;
  const answerIndex = record.answerIndex ?? record.a;

  if (options !== undefined) {
    const optionCount = Array.isArray(options) ? options.length : 0;
    if (!Array.isArray(options) || optionCount !== 4) {
      errors.push(where + ': MCQ must have exactly four options');
    }
    if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex >= optionCount) {
      errors.push(where + ': answer index is missing or outside the options array');
    }
  } else if (typeof record.answer !== 'string' || !record.answer.trim()) {
    errors.push(where + ': non-MCQ record is missing an answer');
  }

  if (batch.sourceDataset === 'Exam Universe original practice' && record.historicalPYQClaim === true) {
    errors.push(where + ': original practice record incorrectly claims historical PYQ status');
  }
}

let manifestRecordSum = 0;

for (const batch of manifest.batches || []) {
  manifestRecordSum += Number(batch.recordsStaged || 0);
  const filePath = path.join(root, batch.file);

  if (!fs.existsSync(filePath)) {
    errors.push(batch.batchId + ': manifest file not found: ' + batch.file);
    continue;
  }

  const extension = path.extname(filePath).toLowerCase();
  if (extension === '.json') {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const records = Array.isArray(data) ? data : data.records;
    if (!Array.isArray(records)) {
      errors.push(batch.batchId + ': JSON file has no records array');
      continue;
    }
    if (records.length !== Number(batch.recordsStaged)) {
      errors.push(batch.batchId + ': manifest says ' + batch.recordsStaged + ' records but file contains ' + records.length);
    }
    records.forEach((record, index) => inspectRecord(record, batch, index + 1));
  } else if (extension === '.jsonl') {
    const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/).filter(line => line.trim());
    if (lines.length !== Number(batch.recordsStaged)) {
      errors.push(batch.batchId + ': manifest says ' + batch.recordsStaged + ' records but JSONL contains ' + lines.length);
    }
    lines.forEach((line, index) => {
      try {
        inspectRecord(JSON.parse(line), batch, index + 1);
      } catch (error) {
        errors.push(batch.batchId + ':' + (index + 1) + ': invalid JSONL: ' + error.message);
      }
    });
  } else {
    skippedFiles += 1;
    warnings.push(batch.batchId + ': skipped non-JSON import file for structural record inspection: ' + batch.file);
  }
}

if (manifestRecordSum !== Number(manifest.totals.recordsStaged)) {
  errors.push('manifest total recordsStaged=' + manifest.totals.recordsStaged + ' does not equal batch sum=' + manifestRecordSum);
}

const result = {
  status: errors.length ? 'FAIL' : 'PASS',
  checkType: 'structural-only; not factual, provenance or rights verification',
  manifestRecordsStaged: manifestRecordSum,
  inspectedRecords,
  skippedNonJsonFiles: skippedFiles,
  uniqueIds: seenIds.size,
  distinctQuestionTexts: seenQuestions.size,
  warningCount: warnings.length,
  errorCount: errors.length,
  warnings,
  errors
};

process.stdout.write(JSON.stringify(result, null, 2) + '\n');
if (errors.length) process.exitCode = 1;
