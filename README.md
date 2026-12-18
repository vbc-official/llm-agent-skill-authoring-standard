# Authoring Progressive-Disclosure Agent Skills That Trigger Reliably (Viết Agent Skill chuẩn Progressive-Disclosure kích hoạt chính xác)

> **Category / Danh mục:** AI, LLM & Agent Engineering | **Repository:** `vbc-official/llm-agent-skill-authoring-standard` | **License:** MIT

- **EN:** Authors modular, progressive-disclosure `SKILL.md` agent skills with crisp trigger descriptions, deterministic workflows, bundled scripts/references, and trigger-accuracy evaluations.
- **VI:** **Viết Agent Skill chuẩn Progressive-Disclosure kích hoạt chính xác** - Biên soạn skill SKILL.md dạng mô-đun hé lộ tăng tiến với mô tả kích hoạt sắc nét, quy trình tất định, script/tài liệu đính kèm và đánh giá độ chính xác khi kích hoạt.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Authoring Progressive-Disclosure Agent Skills That Trigger Reliably** (**Viết Agent Skill chuẩn Progressive-Disclosure kích hoạt chính xác**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Packaging repeatable engineering, data, or domain workflows into reusable `SKILL.md` files for AI coding and research agents.
- Fixing skills that either fail to trigger when needed or trigger falsely on unrelated requests.
- Refactoring bloated 1,000-line instruction files into lean progressive-disclosure skill packages.

**Sample Prompts (EN / VI):**
- *"Use `llm-agent-skill-authoring-standard` to execute Authoring Progressive-Disclosure Agent Skills That Trigger Reliably for my current project."*
- *"Áp dụng skill `llm-agent-skill-authoring-standard` (Viết Agent Skill chuẩn Progressive-Disclosure kích hoạt chính xác) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Authoring Progressive-Disclosure Agent Skills That Trigger Reliably."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Optimize `SKILL.md` for progressive disclosure: lightweight frontmatter (`name` + `description`) is always loaded, `SKILL.md` body loads on trigger, and `scripts/` or `references/` load only when needed.
- Write the frontmatter `description` in third-person with explicit capabilities AND concrete trigger keywords/contexts.
- Keep `SKILL.md` concise, imperative, and procedural - move long reference tables, schemas, and deterministic logic into `references/` and `scripts/`.
- Test skill triggering with both positive (should trigger) and negative (should NOT trigger) prompt suites.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Skill Scope & Audience** | Exact task the skill automates, target agent runtime, and when it should NOT activate. |
| **Procedural Workflow** | Ordered steps, decision branches, tool commands, and verification gates. |
| **Bundled Assets** | Deterministic helper scripts, schema templates, or domain reference docs. |
| **Trigger Test Prompts** | 10+ positive and 10+ negative/near-miss user prompts to validate routing. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Skill Scope & Audience": "<Exact task the skill automates, target agent run>",
  "Procedural Workflow": "<Ordered steps, decision branches, tool commands,>",
  "Bundled Assets": "<Deterministic helper scripts, schema templates, >",
  "Trigger Test Prompts": "<10+ positive and 10+ negative/near-miss user pro>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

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

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Description Budget Rule: Keep frontmatter `description` dense and specific (typically 120 to 350 chars) because it competes for attention in the always-loaded skill catalog.
- Body Size Guideline: Keep `SKILL.md` concise (< 500 lines); split deep reference material into `references/*.md` loaded on demand.
- Script-Over-Prose Rule: Whenever a step requires exact parsing, counting, schema validation, or formatting, bundle a tested script instead of hoping the LLM does it in prose.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Writing vague descriptions like 'Helps with AI tasks', causing the skill to trigger randomly or never.
- [!] Duplicating 800 lines of API documentation directly inside `SKILL.md`, wasting context tokens on every invocation.
- [!] Leaving unfinished stub markers or platform-specific hardcoded user paths inside shared skill instructions.

### Verification Checklist
- [ ] Valid `SKILL.md` with kebab-case `name` and high-signal third-person `description`.
- [ ] Lean procedural workflow with explicit verification steps.
- [ ] Supporting `scripts/` and `references/` (where applicable) with zero hardcoded secrets.
- [ ] Positive/negative trigger test suite and end-to-end execution verification.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/llm-agent-skill-authoring-standard.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\llm-agent-skill-authoring-standard` (Windows) or `~/.gemini/config/plugins/llm-agent-skill-authoring-standard` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/llm-agent-skill-authoring-standard/` into `.agents/skills/llm-agent-skill-authoring-standard` or `.claude/skills/llm-agent-skill-authoring-standard`.

### Repository Layout / Cấu trúc tệp
```text
llm-agent-skill-authoring-standard/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/llm-agent-skill-authoring-standard/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
