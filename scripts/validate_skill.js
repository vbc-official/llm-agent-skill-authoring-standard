#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
