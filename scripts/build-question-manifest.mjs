#!/usr/bin/env node
/**
 * Build an auditable manifest from immutable JSONL question batches.
 * Usage: node scripts/build-question-manifest.mjs [data/batches] [data/manifest.json]
 * No dependencies, network calls, AI services, or paid services.
 */
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import { join, relative, resolve, basename } from "node:path";
import { createHash } from "node:crypto";

const root = resolve(process.argv[2] || "data/batches");
const output = resolve(process.argv[3] || "data/manifest.json");
const categories = new Set(["verified_pyq", "official_model_paper", "original_practice"]);
const publishableRights = new Set(["permission_confirmed", "open_license", "public_domain_confirmed", "original_content"]);
const totals = { scannedRecords: 0, publishedEligibleRecords: 0, needsReview: 0, rightsHold: 0, rejected: 0, invalid: 0 };
const batches = [];

async function walk(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); }
  catch (error) { if (error.code === "ENOENT") return; throw error; }
  for (const entry of entries.sort((a,b) => a.name.localeCompare(b.name))) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile() && entry.name.endsWith(".jsonl")) await processBatch(path);
  }
}

async function processBatch(path) {
  const bytes = await readFile(path);
  const text = bytes.toString("utf8");
  const lines = text.split(/\\r?\\n/).filter(line => line.trim());
  const digest = createHash("sha256").update(bytes).digest("hex");
  const counts = { total: 0, publishedEligible: 0, needsReview: 0, rightsHold: 0, rejected: 0, invalid: 0 };
  const ids = new Set();
  for (let i = 0; i < lines.length; i++) {
    counts.total++;
    totals.scannedRecords++;
    let q;
    try { q = JSON.parse(lines[i]); }
    catch { counts.invalid++; totals.invalid++; continue; }
    if (!q || typeof q !== "object" || Array.isArray(q) || !q.id || !q.question || !categories.has(q.category)) {
      counts.invalid++; totals.invalid++; continue;
    }
    if (ids.has(q.id)) { counts.invalid++; totals.invalid++; continue; }
    ids.add(q.id);
    if (q.reviewStatus === "rejected" || q.rightsStatus === "do_not_republish") {
      counts.rejected++; totals.rejected++; continue;
    }
    if (q.rightsStatus === "permission_required" || q.rightsStatus === "not_assessed") {
      counts.rightsHold++; totals.rightsHold++; continue;
    }
    const originalRightsOK = q.category === "original_practice" && q.rightsStatus === "original_content";
    const licensedRightsOK = publishableRights.has(q.rightsStatus);
    if (q.reviewStatus === "published" && (originalRightsOK || licensedRightsOK)) {
      counts.publishedEligible++; totals.publishedEligibleRecords++;
    } else {
      counts.needsReview++; totals.needsReview++;
    }
  }
  const fileStat = await stat(path);
  batches.push({
    batchId: relative(root, path).replaceAll("\\\\", "/").replace(/\\.jsonl$/, ""),
    category: relative(root, path).split(/[\\/]/)[0] || "unknown",
    file: relative(resolve(root, ".."), path).replaceAll("\\\\", "/"),
    records: counts.total,
    counts,
    bytes: fileStat.size,
    sha256: digest
  });
}

await walk(root);
const manifest = {
  project: "Exam Universe",
  schemaVersion: "1.0.0",
  generatedAt: new Date().toISOString(),
  targetQuestions: 30000000,
  policy: {
    aiFreeRuntime: true,
    budgetINR: 0,
    countOnlyActualRecords: true,
    countOnlyPublishedAndRightsCleared: true,
    excludeSourceCatalogueRowsAndPaperLinks: true
  },
  totals,
  batchCount: batches.length,
  batches
};
await writeFile(output, JSON.stringify(manifest, null, 2) + "\\n", "utf8");
console.log(JSON.stringify({ output, batchCount: batches.length, ...totals }, null, 2));
