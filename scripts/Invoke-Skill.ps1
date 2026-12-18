<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-business-email-concise-clarity.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-business-email-concise-clarity'
)

$ErrorActionPreference = 'Stop'
$SkillId = '407'
$SkillSlug = 'doc-business-email-concise-clarity'
$RepoUrl = 'https://github.com/vbc-official/doc-business-email-concise-clarity.git'

$RequiredInputs = @(
    @{ Field = 'Recipient & Relationship'; Detail = 'Who is receiving the message (executive, client, peer team) and their context level.' },
    @{ Field = 'Primary Ask or Goal'; Detail = 'What you need the reader to do, decide, or know after reading.' },
    @{ Field = 'Key Context & Constraints'; Detail = 'Essential background facts, dates, links, or options to choose from.' },
    @{ Field = 'Deadline & Tone'; Detail = 'Response-by date/time and desired tone (direct, warm-professional, urgent).' }
)
$Checklist = @(
    'Polished email or async update with specific subject line, upfront ask, scannable bullets, and clear deadline.',
    'Throat-clearing filler removed; core ask visible without scrolling.',
    'All referenced links, dates, and timezones verified.',
    'Word count kept concise (<= 150 words for asks, <= 250 for status updates).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Writing Concise, High-Response Business Emails and Async Updates'
            Category = 'Technical & Business Writing'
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
