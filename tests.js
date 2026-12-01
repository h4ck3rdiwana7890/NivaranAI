"use strict";

const assert = require("node:assert/strict");
const engine = require("./app.js");

const testCases = [
  ["Rejects empty string input", () => assert.equal(engine.validateGrievance("").valid, false)],
  ["Rejects whitespace-only input", () => assert.equal(engine.validateGrievance("     ").valid, false)],
  ["Rejects input shorter than 6 chars", () => assert.equal(engine.validateGrievance("help").valid, false)],
  ["Rejects payload exceeding 2000 chars", () => assert.equal(engine.validateGrievance("x".repeat(2001)).valid, false)],
  ["Accepts valid Hinglish complaint", () => assert.equal(engine.validateGrievance("Govindpura mein paani leak hai").valid, true)],
  ["Sanitizes script tags against XSS", () => assert.equal(engine.escapeHTML("<script>x</script>"), "&lt;script&gt;x&lt;/script&gt;")],
  ["Sanitizes quotes and ampersands", () => assert.equal(engine.escapeHTML(`"A" & 'B'`), "&quot;A&quot; &amp; &#039;B&#039;")],
  ["Detects Govindpura repeat ticket BPL-181-4012", () => assert.equal(engine.diagnoseBhopalGrievance("Govindpura paani leak phir se", "Govindpura", "PHE").matched_ticket, "BPL-181-4012")],
  ["Detects MP Nagar pothole ticket BPL-181-3988", () => assert.equal(engine.diagnoseBhopalGrievance("MP Nagar gaddhe again", "MP Nagar", "PWD").matched_ticket, "BPL-181-3988")],
  ["Detects Kolar Road sewage ticket BPL-181-3915", () => assert.equal(engine.diagnoseBhopalGrievance("Kolar nali jaam", "Kolar", "BMC").matched_ticket, "BPL-181-3915")],
  ["Detects BHEL transformer ticket BPL-181-3870", () => assert.equal(engine.diagnoseBhopalGrievance("BHEL transformer trip", "BHEL", "Power").matched_ticket, "BPL-181-3870")],
  ["Enforces LOCKED auto-close guardrail", () => assert.ok(engine.diagnoseBhopalGrievance("Govindpura leak", "Govindpura", "PHE").closure_lock.startsWith("LOCKED"))],
  ["Clusters multi-ward Bhopal batch accurately", () => assert.equal(engine.clusterBhopalBatch(["Govindpura leak", "MP Nagar road", "Kolar sewer"]).length, 3)],
  ["Ignores blank lines in batch clustering", () => assert.equal(engine.clusterBhopalBatch(["", "   ", "BHEL power trip"]).length, 1)]
];

testCases.forEach(([name, fn]) => {
  fn();
  console.log(`PASS: ${name}`);
});
