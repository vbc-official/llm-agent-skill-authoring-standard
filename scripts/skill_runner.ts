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
