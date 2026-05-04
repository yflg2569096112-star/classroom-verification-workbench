import type { ActionType, VerificationRecord } from '../types'

interface ActionButtonsProps {
  record: VerificationRecord
  onAction: (record: VerificationRecord, type: ActionType) => void
}

export function ActionButtons({ record, onAction }: ActionButtonsProps) {
  if (record.processingStatus === 'processed') {
    return null
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onAction(record, 'release')
        }}
        className="rounded-md bg-success px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-success/90"
      >
        确认释放
      </button>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onAction(record, 'reassigned')
        }}
        className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
      >
        已再分配
      </button>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onAction(record, 'non_class')
        }}
        className="rounded-md border border-line bg-surface px-3 py-2 text-sm font-medium text-main transition-colors hover:bg-page"
      >
        非上课占用
      </button>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onAction(record, 'manual')
        }}
        className="rounded-md bg-warning px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-warning/90"
      >
        需人工确认
      </button>
    </div>
  )
}
