#!/usr/bin/env python3
"""Python runner and input validator for doc-business-email-concise-clarity."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
