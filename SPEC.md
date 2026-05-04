# SPEC｜Classroom Verification Workbench

Version date: `2026-05-04`

## Summary

This repository is a public, static rebuild of an internal low-code MVP. It keeps the product logic and interaction model while removing platform runtime, internal identifiers, real people, internal room names, and real data.

The product positioning is fixed: pre-change classroom status verification, AI multi-source matching preview, and assistant confirmation. It is not an automatic scheduling system and not an automatic release system.

## Routing And Deployment

Use React Router `HashRouter` for GitHub Pages.

```tsx
<HashRouter>
  <Routes>
    <Route path="/" element={<Navigate to="/verification" replace />} />
    <Route path="/verification" element={<VerificationWorkbench />} />
  </Routes>
</HashRouter>
```

Do not add `basename` to `HashRouter`.

Vite must set a GitHub Pages base path:

```ts
export default defineConfig({
  base: '/classroom-verification-workbench/',
  plugins: [react()],
})
```

If the repository name changes, update `base` to `/<repo-name>/`.

Deployment target is the `gh-pages` branch. Do not rely on a GitHub Actions workflow for the public showcase unless the GitHub credential has `workflow` scope.

## Field Naming

Use the public field names in code. Exported low-code field names are reference only.

| Exported field | Public field | Display name |
| --- | --- | --- |
| `studentName` | `currentUseObject` | 使用对象 |

## Independent Type Unions

Do not reuse the same union type for different business fields.

```ts
type TriggerSource =
  | 'schedule_cancelled'
  | 'secondary_booking'
  | 'non_class_occupied'
  | 'chat_note'
  | 'manual'

type ProcessingStatus = 'pending' | 'conflict' | 'manual_review' | 'processed'

type AssistantConclusion =
  | 'undecided'
  | 'release_confirmed'
  | 'reassigned'
  | 'non_class_occupied'
  | 'needs_manual_review'

type FinalStatus = 'unconfirmed' | 'released' | 'occupied' | 'needs_confirmation'
```

`triggerSource.secondary_booking` means the source is a secondary booking request. It must not be named `reassigned`, because `assistantConclusion.reassigned` means the assistant confirmed the room was reassigned.

`triggerSource.non_class_occupied` and `assistantConclusion.non_class_occupied` are semantically related but scoped to different fields. Define them separately.

## Fixed Mock Data

Use exactly 8 records. Do not randomly generate or rename records.

| recordNumber | triggerSource | classroom | date | timeSlot | currentUseObject | courseName | processingStatus | assistantConclusion | finalStatus | handler | handleTime | remarks | aiConclusion | infoGaps |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VRF-20260503-001 | schedule_cancelled | 101 | 2026-05-03 | 10:00-12:00 | 学生A | 英语课程A | pending | undecided | unconfirmed |  |  |  | 课表显示课程已取消，但申请记录尚未同步，需核验该时段是否可释放。 | 取消原因；释放确认 |
| VRF-20260503-002 | chat_note | 102 | 2026-05-03 | 14:00-15:00 | 学生B | 自习 | conflict | undecided | unconfirmed |  |  |  | 课表显示 102 在 14:00-15:00 课程取消，但群消息提到该时段已安排学生自习，疑似同一时段来源冲突。 | 课表取消是否生效；自习安排是否正式 |
| VRF-20260503-003 | chat_note | 103 | 2026-05-03 | 13:00-? | 学生C | 未确认用途 | manual_review | undecided | unconfirmed |  |  |  | 群消息只说明 103 今天下午被使用，但缺少结束时间和具体用途，需人工补充。 | 结束时间；使用目的 |
| VRF-20260503-004 | secondary_booking | 201 | 2026-05-03 | 14:00-16:00 | 学生D | 英语课程B | pending | undecided | unconfirmed |  |  |  | 二次安排申请已出现，但原课程取消状态不明确，需核验是否存在占用冲突。 | 原课程状态；是否冲突 |
| VRF-20260503-005 | non_class_occupied | 202 | 2026-05-03 | 09:00-11:00 | 备课老师 | 备课 / 面谈 | pending | undecided | unconfirmed |  |  |  | 申请备注显示该时段可能用于非上课事项，但用途描述不完整，需核验是否仍被占用。 | 具体用途；是否可释放 |
| VRF-20260503-006 | schedule_cancelled | 101 | 2026-05-03 | 15:00-17:00 | 无 | 英语课程C | processed | release_confirmed | released | 演示助教 | 2026-05-03 09:30 | 已确认无二次占用，进入可用状态。 | 多源信息一致：课表取消且未发现二次占用，助教已确认释放。 | 无 |
| VRF-20260503-007 | manual | 203 | 2026-05-03 | 13:00-15:00 | 模考学生 | 模考 | processed | reassigned | occupied | 演示助教 | 2026-05-03 10:15 | 已确认该时段用于模考，保持占用。 | 手动补录显示原时段空出后已被模考使用，助教已确认仍被占用。 | 无 |
| VRF-20260503-008 | chat_note | 204 | 2026-05-03 | 10:00-12:00 | 学生E | 英语课程D | manual_review | needs_manual_review | needs_confirmation | 演示助教 | 2026-05-03 10:40 | 等待进一步人工确认。 | 群消息与课表信息矛盾，当前无法判断真实占用状态，需进一步人工确认。 | 需联系任课老师确认 |

Initial counts must be: pending 3, conflict 1, manual review 2, processed 2.

## Business Rules

The old internal export incorrectly mapped non-class occupancy to released. This specification overrides that behavior.

Correct action mapping:

- Confirm release: `processed / release_confirmed / released`
- Reassigned: `processed / reassigned / occupied`
- Non-class occupied: `processed / non_class_occupied / occupied`
- Manual review: `manual_review / needs_manual_review / needs_confirmation`

Every action must open a confirmation dialog first. The user can enter remarks. After confirmation, update the record with remarks, current time, and handler `演示助教`.

## Page Structure

The page is `VerificationWorkbench`.

Required components:

- `StatsCard`
- `RecordCard`
- `RecordDetail`
- `ActionButtons`
- `AIPreview`

The four stat cards are also the filter controls. No separate tab component is required in v1.

AI preview sections must display `aiConclusion` and `infoGaps`, and must clearly label the content as mock output.

## Styling

Use Tailwind theme tokens instead of raw HSL values in components. Component files should use semantic classes such as `bg-page`, `text-main`, `border-line`, `bg-primary`, `bg-success`, `bg-warning`, and `bg-danger`.

Theme tokens are defined in `tailwind.config.js`:

| Token | Value | Usage |
| --- | --- | --- |
| `page` | `hsl(210 20% 98%)` | Page background |
| `surface` | `hsl(0 0% 100%)` | Cards and dialogs |
| `main` | `hsl(215 25% 15%)` | Primary text |
| `muted` | `hsl(215 15% 45%)` | Secondary text |
| `line` | `hsl(210 15% 90%)` | Borders |
| `primary` | `hsl(205 85% 45%)` | Pending / primary action |
| `primary.soft` | `hsl(205 85% 95%)` | Soft primary background |
| `primary.dark` | `hsl(205 85% 20%)` | Primary foreground on soft background |
| `success` | `hsl(145 65% 48%)` | Processed / release confirmed |
| `warning` | `hsl(35 85% 55%)` | Manual review / info gaps |
| `danger` | `hsl(0 75% 55%)` | Conflict |
| `purple` | `hsl(270 60% 55%)` | Non-class occupancy source |

Do not place raw `hsl(...)` values inside component files. If a new color is needed, add a named token first.

## Test Plan

- `npm install && npm run dev` starts without errors.
- `/#/verification` renders without login.
- Initial counts are 3 pending, 1 conflict, 2 manual review, 2 processed.
- Clicking a stat card filters the list; clicking it again clears the filter.
- Expanding a record shows source detail, use object, AI preview, gaps, status flow, and actions.
- All four actions open a confirmation dialog, accept remarks, update status, update handler, update time, and show a toast.
- Non-class occupancy results in occupied, not released.
- AI fields are visibly labeled as mock output.
- A repository scan for internal organization names, old room code patterns, platform package names, app IDs, and real names should return no matches.
- After GitHub Pages deployment from the `gh-pages` branch, `https://<user>.github.io/<repo>/#/verification` renders without a blank screen or JS/CSS 404 errors.
