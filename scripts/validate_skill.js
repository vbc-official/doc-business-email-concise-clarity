#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "407",
  "slug": "doc-business-email-concise-clarity",
  "title": "Writing Concise, High-Response Business Emails and Async Updates",
  "description": "Crafts concise, high-response business emails, Slack announcements, and async status updates using clear subject lines, upfront asks, scannable formatting, and explicit deadlines.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Recipient & Relationship",
      "detail": "Who is receiving the message (executive, client, peer team) and their context level."
    },
    {
      "field": "Primary Ask or Goal",
      "detail": "What you need the reader to do, decide, or know after reading."
    },
    {
      "field": "Key Context & Constraints",
      "detail": "Essential background facts, dates, links, or options to choose from."
    },
    {
      "field": "Deadline & Tone",
      "detail": "Response-by date/time and desired tone (direct, warm-professional, urgent)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Write a High-Signal Subject Line",
      "actions": [
        "Include an action tag when appropriate (`[Action Required]`, `[Decision Needed]`, `[FYI]`) plus the specific topic and date.",
        "Keep subject lines under 60 characters so they do not truncate on mobile."
      ]
    },
    {
      "stepTitle": "Front-Load the Purpose and Ask (First 2 Sentences)",
      "actions": [
        "State why you are writing and the exact action or decision needed in the opening lines.",
        "If offering choices, present Option A vs Option B clearly with your recommendation."
      ]
    },
    {
      "stepTitle": "Structure Supporting Context for 10-Second Scanning",
      "actions": [
        "Keep paragraphs to 2-3 lines max and use bullet points for 3+ items or dates.",
        "Include direct links to docs or tickets rather than pasting walls of background text."
      ]
    },
    {
      "stepTitle": "Close with Explicit Next Steps and Deadlines",
      "actions": [
        "State the exact deadline (including timezone) and what happens by default if no reply is received (when appropriate).",
        "List named owners for multi-person threads."
      ]
    },
    {
      "stepTitle": "Trim 25% Before Sending",
      "actions": [
        "Remove throat-clearing openers ('I hope this email finds you well, I just wanted to reach out...').",
        "Verify tone is polite, confident, and free of passive-aggressive phrasing."
      ]
    }
  ],
  "rules": [
    "Subject Formula: `[Tag] Topic - Specific Outcome or Date` (e.g., `[Decision Needed] Q4 Vendor Renewal by Thu 5pm PT`).",
    "Length Target: 75-150 words for routine requests; <= 250 words for async status updates.",
    "The 'If-No-Reply' Clause: For low-risk approvals, state 'If I don't hear concerns by [Day/Time], I will proceed with Option A.'"
  ],
  "pitfalls": [
    "Burying the actual question in the final paragraph after 4 paragraphs of backstory.",
    "Sending vague 'Quick question' or 'Following up' subject lines.",
    "Using 'FYI' when you actually need someone to approve or review something."
  ],
  "checklist": [
    "Polished email or async update with specific subject line, upfront ask, scannable bullets, and clear deadline.",
    "Throat-clearing filler removed; core ask visible without scrolling.",
    "All referenced links, dates, and timezones verified.",
    "Word count kept concise (<= 150 words for asks, <= 250 for status updates)."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
