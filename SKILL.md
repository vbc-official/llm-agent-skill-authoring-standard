---
name: llm-agent-skill-authoring-standard
description: >-
  Use when: Packaging repeatable engineering, data, or domain workflows into reusable `SKILL.md` files for AI coding and research agents. Authors modular, progressive-disclosure `SKILL.md` agent skills with crisp trigger descriptions, deterministic workflows, bundled scripts/references, and trigger-accuracy evaluations. Produces: Valid `SKILL.md` with kebab-case `name` and high-signal third-person `description`. | Kích hoạt khi cần: Viết Agent Skill chuẩn Progressive-Disclosure kích hoạt chính xác - Biên soạn skill SKILL.md dạng mô-đun hé lộ tăng tiến với mô tả kích hoạt sắc nét, quy trình tất định, script/tài liệu đính kèm và đánh giá độ chính xác khi kích hoạt..
---

# Authoring Progressive-Disclosure Agent Skills That Trigger Reliably (Viết Agent Skill chuẩn Progressive-Disclosure kích hoạt chính xác)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** AI, LLM & Agent Engineering | **Repository:** `vbc-official/llm-agent-skill-authoring-standard`
> **VI Summary:** Biên soạn skill SKILL.md dạng mô-đun hé lộ tăng tiến với mô tả kích hoạt sắc nét, quy trình tất định, script/tài liệu đính kèm và đánh giá độ chính xác khi kích hoạt.

## 1. When to Use / Khi nào kích hoạt
- Packaging repeatable engineering, data, or domain workflows into reusable `SKILL.md` files for AI coding and research agents.
- Fixing skills that either fail to trigger when needed or trigger falsely on unrelated requests.
- Refactoring bloated 1,000-line instruction files into lean progressive-disclosure skill packages.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Optimize `SKILL.md` for progressive disclosure: lightweight frontmatter (`name` + `description`) is always loaded, `SKILL.md` body loads on trigger, and `scripts/` or `references/` load only when needed.
- Write the frontmatter `description` in third-person with explicit capabilities AND concrete trigger keywords/contexts.
- Keep `SKILL.md` concise, imperative, and procedural - move long reference tables, schemas, and deterministic logic into `references/` and `scripts/`.
- Test skill triggering with both positive (should trigger) and negative (should NOT trigger) prompt suites.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Skill Scope & Audience** | Exact task the skill automates, target agent runtime, and when it should NOT activate. |
| **Procedural Workflow** | Ordered steps, decision branches, tool commands, and verification gates. |
| **Bundled Assets** | Deterministic helper scripts, schema templates, or domain reference docs. |
| **Trigger Test Prompts** | 10+ positive and 10+ negative/near-miss user prompts to validate routing. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
### Step 1: Scope a Single Cohesive Skill Capability
  - Ensure the skill covers one clear workflow rather than cramming unrelated domains into one file.
  - Pick a descriptive kebab-case `name` (`^[a-z0-9]+(-[a-z0-9]+)*$`).

### Step 2: Craft a High-Signal Frontmatter Description
  - Write 1 to 3 crisp third-person sentences stating what the skill does, key technologies/artifacts, and explicit 'Use when...' trigger conditions.
  - Include 'Do not use for...' disambiguation when a sibling skill handles a closely related task.

### Step 3: Structure SKILL.md with Progressive Disclosure
  - Keep `SKILL.md` body focused on core rules, required inputs, ordered workflow steps, and verification checklist (ideally under 250 to 400 lines).
  - Offload heavy API tables, long examples, and deterministic validation into `references/` and `scripts/` and link them explicitly.

### Step 4: Add Deterministic Scripts and Guardrails
  - Replace error-prone manual calculations or file checks with small self-contained CLI scripts in `scripts/`.
  - State explicit pre-flight and post-flight verification commands the agent must run before finishing.

### Step 5: Test Trigger Precision and End-to-End Execution
  - Evaluate skill selection against positive prompts and near-miss negative prompts to verify high recall and low false-positive triggering.
  - Run a full end-to-end task with the skill active to confirm instructions are unambiguous and free of unfinished stubs.

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Description Budget Rule: Keep frontmatter `description` dense and specific (typically 120 to 350 chars) because it competes for attention in the always-loaded skill catalog.
- Body Size Guideline: Keep `SKILL.md` concise (< 500 lines); split deep reference material into `references/*.md` loaded on demand.
- Script-Over-Prose Rule: Whenever a step requires exact parsing, counting, schema validation, or formatting, bundle a tested script instead of hoping the LLM does it in prose.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Writing vague descriptions like 'Helps with AI tasks', causing the skill to trigger randomly or never.
- [!] Duplicating 800 lines of API documentation directly inside `SKILL.md`, wasting context tokens on every invocation.
- [!] Leaving unfinished stub markers or platform-specific hardcoded user paths inside shared skill instructions.

### Verification Checklist
- [ ] Valid `SKILL.md` with kebab-case `name` and high-signal third-person `description`.
- [ ] Lean procedural workflow with explicit verification steps.
- [ ] Supporting `scripts/` and `references/` (where applicable) with zero hardcoded secrets.
- [ ] Positive/negative trigger test suite and end-to-end execution verification.
