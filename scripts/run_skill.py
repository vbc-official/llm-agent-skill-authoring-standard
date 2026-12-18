#!/usr/bin/env python3
"""Python runner and input validator for llm-agent-skill-authoring-standard."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "200",
  "slug": "llm-agent-skill-authoring-standard",
  "title": "Authoring Progressive-Disclosure Agent Skills That Trigger Reliably",
  "description": "Authors modular, progressive-disclosure `SKILL.md` agent skills with crisp trigger descriptions, deterministic workflows, bundled scripts/references, and trigger-accuracy evaluations.",
  "category": "AI, LLM & Agent Engineering",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Skill Scope & Audience",
      "detail": "Exact task the skill automates, target agent runtime, and when it should NOT activate."
    },
    {
      "field": "Procedural Workflow",
      "detail": "Ordered steps, decision branches, tool commands, and verification gates."
    },
    {
      "field": "Bundled Assets",
      "detail": "Deterministic helper scripts, schema templates, or domain reference docs."
    },
    {
      "field": "Trigger Test Prompts",
      "detail": "10+ positive and 10+ negative/near-miss user prompts to validate routing."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Scope a Single Cohesive Skill Capability",
      "actions": [
        "Ensure the skill covers one clear workflow rather than cramming unrelated domains into one file.",
        "Pick a descriptive kebab-case `name` (`^[a-z0-9]+(-[a-z0-9]+)*$`)."
      ]
    },
    {
      "stepTitle": "Craft a High-Signal Frontmatter Description",
      "actions": [
        "Write 1 to 3 crisp third-person sentences stating what the skill does, key technologies/artifacts, and explicit 'Use when...' trigger conditions.",
        "Include 'Do not use for...' disambiguation when a sibling skill handles a closely related task."
      ]
    },
    {
      "stepTitle": "Structure SKILL.md with Progressive Disclosure",
      "actions": [
        "Keep `SKILL.md` body focused on core rules, required inputs, ordered workflow steps, and verification checklist (ideally under 250 to 400 lines).",
        "Offload heavy API tables, long examples, and deterministic validation into `references/` and `scripts/` and link them explicitly."
      ]
    },
    {
      "stepTitle": "Add Deterministic Scripts and Guardrails",
      "actions": [
        "Replace error-prone manual calculations or file checks with small self-contained CLI scripts in `scripts/`.",
        "State explicit pre-flight and post-flight verification commands the agent must run before finishing."
      ]
    },
    {
      "stepTitle": "Test Trigger Precision and End-to-End Execution",
      "actions": [
        "Evaluate skill selection against positive prompts and near-miss negative prompts to verify high recall and low false-positive triggering.",
        "Run a full end-to-end task with the skill active to confirm instructions are unambiguous and free of unfinished stubs."
      ]
    }
  ],
  "rules": [
    "Description Budget Rule: Keep frontmatter `description` dense and specific (typically 120 to 350 chars) because it competes for attention in the always-loaded skill catalog.",
    "Body Size Guideline: Keep `SKILL.md` concise (< 500 lines); split deep reference material into `references/*.md` loaded on demand.",
    "Script-Over-Prose Rule: Whenever a step requires exact parsing, counting, schema validation, or formatting, bundle a tested script instead of hoping the LLM does it in prose."
  ],
  "pitfalls": [
    "Writing vague descriptions like 'Helps with AI tasks', causing the skill to trigger randomly or never.",
    "Duplicating 800 lines of API documentation directly inside `SKILL.md`, wasting context tokens on every invocation.",
    "Leaving unfinished stub markers or platform-specific hardcoded user paths inside shared skill instructions."
  ],
  "checklist": [
    "Valid `SKILL.md` with kebab-case `name` and high-signal third-person `description`.",
    "Lean procedural workflow with explicit verification steps.",
    "Supporting `scripts/` and `references/` (where applicable) with zero hardcoded secrets.",
    "Positive/negative trigger test suite and end-to-end execution verification."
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
