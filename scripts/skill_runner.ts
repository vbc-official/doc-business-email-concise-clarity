import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
