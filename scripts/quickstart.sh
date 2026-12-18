#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="200"
SKILL_SLUG="llm-agent-skill-authoring-standard"
REPO_URL="https://github.com/vbc-official/llm-agent-skill-authoring-standard.git"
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
  printf '  - %s: %s\n' "Skill Scope & Audience" "Exact task the skill automates, target agent runtime, and when it should NOT activate."
  printf '  - %s: %s\n' "Procedural Workflow" "Ordered steps, decision branches, tool commands, and verification gates."
  printf '  - %s: %s\n' "Bundled Assets" "Deterministic helper scripts, schema templates, or domain reference docs."
  printf '  - %s: %s\n' "Trigger Test Prompts" "10+ positive and 10+ negative/near-miss user prompts to validate routing."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Valid `SKILL.md` with kebab-case `name` and high-signal third-person `description`."
  printf '%s\n' "2. [ ] Lean procedural workflow with explicit verification steps."
  printf '%s\n' "3. [ ] Supporting `scripts/` and `references/` (where applicable) with zero hardcoded secrets."
  printf '%s\n' "4. [ ] Positive/negative trigger test suite and end-to-end execution verification."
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
