#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="407"
SKILL_SLUG="doc-business-email-concise-clarity"
REPO_URL="https://github.com/vbc-official/doc-business-email-concise-clarity.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Recipient & Relationship" "Who is receiving the message (executive, client, peer team) and their context level."
  printf '  - %s: %s\n' "Primary Ask or Goal" "What you need the reader to do, decide, or know after reading."
  printf '  - %s: %s\n' "Key Context & Constraints" "Essential background facts, dates, links, or options to choose from."
  printf '  - %s: %s\n' "Deadline & Tone" "Response-by date/time and desired tone (direct, warm-professional, urgent)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Polished email or async update with specific subject line, upfront ask, scannable bullets, and clear deadline."
  printf '%s\n' "2. [ ] Throat-clearing filler removed; core ask visible without scrolling."
  printf '%s\n' "3. [ ] All referenced links, dates, and timezones verified."
  printf '%s\n' "4. [ ] Word count kept concise (<= 150 words for asks, <= 250 for status updates)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
