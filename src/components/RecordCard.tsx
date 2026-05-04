import { ChevronDown, ChevronUp } from 'lucide-react'
import { ActionButtons } from './ActionButtons'
import { RecordDetail } from './RecordDetail'
import {
  processingStatusLabels,
  triggerSourceClasses,
  triggerSourceLabels,
} from '../constants/labels'
import { cn } from '../lib/cn'
import type { ActionType, VerificationRecord } from '../types'

interface RecordCardProps {
  record: VerificationRecord
  expanded: boolean
  onExpand: (id: string) => void
  onAction: (record: VerificationRecord, type: ActionType) => void
}

export function RecordCard({ record, expanded, onExpand, onAction }: RecordCardProps) {
  const status = processingStatusLabels[record.processingStatus]

  return (
    <article className="overflow-hidden rounded-lg border border-line bg-surface">
      <div
        className="cursor-pointer p-4 transition-colors hover:bg-page"
        onClick={() => onExpand(record.id)}
      >
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-main">{record.recordNumber}</span>
              <span
                className={cn(
                  'rounded-full border px-2.5 py-1 text-xs font-medium',
                  triggerSourceClasses[record.triggerSource],
                )}
              >
                {triggerSourceLabels[record.triggerSource]}
              </span>
              <span
                className={cn(
                  'rounded-full px-2.5 py-1 text-xs font-medium text-white',
                  status.colorClass,
                )}
              >
                {status.label}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              <span className="font-medium text-main">{record.classroom}</span>
              <span>{record.date}</span>
              <span>{record.timeSlot}</span>
              <span>{record.currentUseObject}</span>
            </div>
            <div className="mt-2 line-clamp-1 text-sm text-muted">
              <span className="mr-2 rounded bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary-dark">
                AI 模拟输出
              </span>
              {record.aiConclusion}
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <ActionButtons record={record} onAction={onAction} />
            <button
              type="button"
              className="self-start rounded-md p-2 text-muted transition-colors hover:bg-page hover:text-main"
              aria-label={expanded ? '收起详情' : '展开详情'}
            >
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
      {expanded && <RecordDetail record={record} />}
    </article>
  )
}
