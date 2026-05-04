import { useMemo, useState } from 'react'
import { AlertCircle, CheckCircle2, FileText, HelpCircle, XCircle } from 'lucide-react'
import { toast } from 'sonner'
import { RecordCard } from '../components/RecordCard'
import { StatsCard } from '../components/StatsCard'
import { DEMO_DATE, DEMO_HANDLER } from '../constants/labels'
import { mockData } from '../data/mockData'
import type { ActionType, AssistantConclusion, FinalStatus, ProcessingStatus, VerificationRecord } from '../types'

interface DialogState {
  record: VerificationRecord
  type: ActionType
}

const actionCopy: Record<ActionType, { title: string; description: (record: VerificationRecord) => string }> = {
  release: {
    title: '确认释放教室',
    description: (record) => `确认将 ${record.classroom} 标记为已释放？`,
  },
  reassigned: {
    title: '确认已再分配',
    description: (record) => `确认 ${record.classroom} 已被重新安排使用？`,
  },
  non_class: {
    title: '确认为非上课占用',
    description: (record) => `确认 ${record.classroom} 为非上课占用，暂不进入可释放状态？`,
  },
  manual: {
    title: '需要人工确认',
    description: (record) => `将 ${record.classroom} 标记为需要继续人工确认？`,
  },
}

const conclusionMap: Record<
  ActionType,
  {
    conclusion: AssistantConclusion
    status: ProcessingStatus
    final: FinalStatus
    defaultRemarks: string
  }
> = {
  release: {
    conclusion: 'release_confirmed',
    status: 'processed',
    final: 'released',
    defaultRemarks: '已确认该时段可释放。',
  },
  reassigned: {
    conclusion: 'reassigned',
    status: 'processed',
    final: 'occupied',
    defaultRemarks: '已确认该时段被重新安排使用。',
  },
  non_class: {
    conclusion: 'non_class_occupied',
    status: 'processed',
    final: 'occupied',
    defaultRemarks: '已确认该时段为非上课占用。',
  },
  manual: {
    conclusion: 'needs_manual_review',
    status: 'manual_review',
    final: 'needs_confirmation',
    defaultRemarks: '需要继续人工确认。',
  },
}

export function VerificationWorkbench() {
  const [records, setRecords] = useState<VerificationRecord[]>(mockData)
  const [activeFilter, setActiveFilter] = useState<ProcessingStatus | 'all'>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [dialogState, setDialogState] = useState<DialogState | null>(null)
  const [remarks, setRemarks] = useState('')

  const stats = useMemo(
    () => ({
      pending: records.filter((record) => record.processingStatus === 'pending').length,
      conflict: records.filter((record) => record.processingStatus === 'conflict').length,
      manual_review: records.filter((record) => record.processingStatus === 'manual_review').length,
      processed: records.filter((record) => record.processingStatus === 'processed').length,
    }),
    [records],
  )

  const filteredRecords = useMemo(
    () =>
      activeFilter === 'all'
        ? records
        : records.filter((record) => record.processingStatus === activeFilter),
    [activeFilter, records],
  )

  const handleFilter = (filter: ProcessingStatus) => {
    setActiveFilter((current) => (current === filter ? 'all' : filter))
  }

  const handleAction = (record: VerificationRecord, type: ActionType) => {
    setDialogState({ record, type })
    setRemarks('')
  }

  const handleConfirm = () => {
    if (!dialogState) return

    const result = conclusionMap[dialogState.type]
    const finalRemarks = remarks.trim() || result.defaultRemarks

    setRecords((currentRecords) =>
      currentRecords.map((record) =>
        record.id === dialogState.record.id
          ? {
              ...record,
              processingStatus: result.status,
              assistantConclusion: result.conclusion,
              finalStatus: result.final,
              handler: DEMO_HANDLER,
              handleTime: new Date().toLocaleString('zh-CN', {
                hour12: false,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              }),
              remarks: finalRemarks,
            }
          : record,
      ),
    )

    toast.success(`已更新：${dialogState.record.recordNumber}`)
    setDialogState(null)
    setRemarks('')
  }

  const dialogContent = dialogState ? actionCopy[dialogState.type] : null

  return (
    <main className="min-h-screen bg-page p-4 text-main sm:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-normal text-main">教室状态变更前核验工作台</h1>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">
              集中核验课表取消、二次安排、非上课占用和群消息补录。AI 区域为模拟输出，最终状态必须由助教确认。
            </p>
          </div>
          <div className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-muted">
            演示日期：{DEMO_DATE}
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" aria-label="状态统计">
          <StatsCard
            label="今日待核验"
            value={stats.pending}
            icon={FileText}
            active={activeFilter === 'pending'}
            colorClass="text-primary"
            softClass="bg-primary/10"
            onClick={() => handleFilter('pending')}
          />
          <StatsCard
            label="疑似冲突"
            value={stats.conflict}
            icon={AlertCircle}
            active={activeFilter === 'conflict'}
            colorClass="text-danger"
            softClass="bg-danger/10"
            onClick={() => handleFilter('conflict')}
          />
          <StatsCard
            label="需人工确认"
            value={stats.manual_review}
            icon={HelpCircle}
            active={activeFilter === 'manual_review'}
            colorClass="text-warning"
            softClass="bg-warning/10"
            onClick={() => handleFilter('manual_review')}
          />
          <StatsCard
            label="已处理"
            value={stats.processed}
            icon={CheckCircle2}
            active={activeFilter === 'processed'}
            colorClass="text-success"
            softClass="bg-success/10"
            onClick={() => handleFilter('processed')}
          />
        </section>

        <section className="rounded-lg border border-line bg-surface shadow-sm">
          <div className="border-b border-line px-4 py-4">
            <h2 className="text-lg font-semibold text-main">核验记录列表</h2>
            <p className="mt-1 text-sm text-muted">点击统计卡片筛选，再次点击取消筛选。</p>
          </div>
          <div className="space-y-3 p-4">
            {filteredRecords.map((record) => (
              <RecordCard
                key={record.id}
                record={record}
                expanded={expandedId === record.id}
                onExpand={(id) => setExpandedId((current) => (current === id ? null : id))}
                onAction={handleAction}
              />
            ))}

            {filteredRecords.length === 0 && (
              <div className="py-12 text-center">
                <XCircle className="mx-auto mb-3 h-12 w-12 text-line" aria-hidden="true" />
                <p className="text-muted">暂无记录</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {dialogState && dialogContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-lg rounded-lg border border-line bg-surface p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-main">{dialogContent.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{dialogContent.description(dialogState.record)}</p>
            <label className="mt-5 block text-sm font-medium text-main" htmlFor="remarks">
              处理备注
            </label>
            <textarea
              id="remarks"
              value={remarks}
              onChange={(event) => setRemarks(event.target.value)}
              placeholder="请输入处理备注，留空则使用默认演示备注"
              className="mt-2 min-h-24 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-main outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setDialogState(null)}
                className="rounded-md border border-line px-4 py-2 text-sm font-medium text-main transition-colors hover:bg-page"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
