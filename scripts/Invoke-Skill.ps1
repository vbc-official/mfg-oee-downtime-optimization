<#
.SYNOPSIS
PowerShell runner for standalone skill repository mfg-oee-downtime-optimization.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mfg-oee-downtime-optimization'
)

$ErrorActionPreference = 'Stop'
$SkillId = '278'
$SkillSlug = 'mfg-oee-downtime-optimization'
$RepoUrl = 'https://github.com/vbc-official/mfg-oee-downtime-optimization.git'

$RequiredInputs = @(
    @{ Field = 'Thời gian ca làm việc kế hoạch'; Detail = 'Tổng thời gian phân bổ cho máy chạy trong ca, trừ đi thời gian nghỉ ăn ca, họp đầu ca hoặc dừng theo kế hoạch không có đơn hàng.' },
    @{ Field = 'Nhật ký dừng máy (Downtime Log)'; Detail = 'Thời điểm bắt đầu - kết thúc, tổng số phút dừng và mã nguyên nhân dừng máy (hỏng cơ, điện, thiếu phôi, đổi mã).' },
    @{ Field = 'Tốc độ thiết kế chuẩn (Ideal Cycle Time)'; Detail = 'Thời gian chu kỳ lý tưởng để sản xuất 1 sản phẩm hoặc sản lượng tối đa/giờ theo thông số nhà sản xuất máy.' },
    @{ Field = 'Sản lượng thực tế và sản lượng đạt'; Detail = 'Tổng số lượng sản phẩm máy đã chạy ra (Total Count) và số lượng đạt chất lượng lần đầu (Good Count), tách riêng phế phẩm và hàng sửa.' }
)
$Checklist = @(
    'Bộ quy chuẩn định nghĩa thời gian và bảng mã nguyên nhân dừng máy (Downtime Reason Code List).',
    'Bảng tính hoặc Dashboard theo dõi OEE (A, P, Q) theo ngày/tuần/ca và theo từng máy trọng yếu.',
    'Biểu đồ Pareto phân tích Top 5 nguyên nhân gây dừng máy và tổn thất năng suất lớn nhất.',
    'Kế hoạch hành động cải tiến (giảm đổi mã SMED, sửa lỗi lặp lại) kèm mục tiêu tăng % OEE cụ thể.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Đo lường Hiệu suất thiết bị tổng thể (OEE) và giảm thời gian dừng máy'
            Category = 'Sản xuất, Chất lượng, ISO & An toàn'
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
