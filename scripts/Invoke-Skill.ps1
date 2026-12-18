<#
.SYNOPSIS
PowerShell runner for standalone skill repository llm-agent-skill-authoring-standard.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/llm-agent-skill-authoring-standard'
)

$ErrorActionPreference = 'Stop'
$SkillId = '200'
$SkillSlug = 'llm-agent-skill-authoring-standard'
$RepoUrl = 'https://github.com/vbc-official/llm-agent-skill-authoring-standard.git'

$RequiredInputs = @(
    @{ Field = 'Skill Scope & Audience'; Detail = 'Exact task the skill automates, target agent runtime, and when it should NOT activate.' },
    @{ Field = 'Procedural Workflow'; Detail = 'Ordered steps, decision branches, tool commands, and verification gates.' },
    @{ Field = 'Bundled Assets'; Detail = 'Deterministic helper scripts, schema templates, or domain reference docs.' },
    @{ Field = 'Trigger Test Prompts'; Detail = '10+ positive and 10+ negative/near-miss user prompts to validate routing.' }
)
$Checklist = @(
    'Valid `SKILL.md` with kebab-case `name` and high-signal third-person `description`.',
    'Lean procedural workflow with explicit verification steps.',
    'Supporting `scripts/` and `references/` (where applicable) with zero hardcoded secrets.',
    'Positive/negative trigger test suite and end-to-end execution verification.'
)

$WorkflowSteps = @(
    @{ Step = 'Scope a Single Cohesive Skill Capability'; Actions = @('Ensure the skill covers one clear workflow rather than cramming unrelated domains into one file.', 'Pick a descriptive kebab-case `name` (`^[a-z0-9]+(-[a-z0-9]+)*$`).') },
    @{ Step = 'Craft a High-Signal Frontmatter Description'; Actions = @('Write 1 to 3 crisp third-person sentences stating what the skill does, key technologies/artifacts, and explicit ''Use when...'' trigger conditions.', 'Include ''Do not use for...'' disambiguation when a sibling skill handles a closely related task.') },
    @{ Step = 'Structure SKILL.md with Progressive Disclosure'; Actions = @('Keep `SKILL.md` body focused on core rules, required inputs, ordered workflow steps, and verification checklist (ideally under 250 to 400 lines).', 'Offload heavy API tables, long examples, and deterministic validation into `references/` and `scripts/` and link them explicitly.') },
    @{ Step = 'Add Deterministic Scripts and Guardrails'; Actions = @('Replace error-prone manual calculations or file checks with small self-contained CLI scripts in `scripts/`.', 'State explicit pre-flight and post-flight verification commands the agent must run before finishing.') },
    @{ Step = 'Test Trigger Precision and End-to-End Execution'; Actions = @('Evaluate skill selection against positive prompts and near-miss negative prompts to verify high recall and low false-positive triggering.', 'Run a full end-to-end task with the skill active to confirm instructions are unambiguous and free of unfinished stubs.') }
)
$Rules = @(
    'Description Budget Rule: Keep frontmatter `description` dense and specific (typically 120 to 350 chars) because it competes for attention in the always-loaded skill catalog.',
    'Body Size Guideline: Keep `SKILL.md` concise (< 500 lines); split deep reference material into `references/*.md` loaded on demand.',
    'Script-Over-Prose Rule: Whenever a step requires exact parsing, counting, schema validation, or formatting, bundle a tested script instead of hoping the LLM does it in prose.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Authoring Progressive-Disclosure Agent Skills That Trigger Reliably'
            Category = 'AI, LLM & Agent Engineering'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
