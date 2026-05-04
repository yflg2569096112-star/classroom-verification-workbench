import type {
  AssistantConclusion,
  FinalStatus,
  ProcessingStatus,
  TriggerSource,
} from '../types'

export const DEMO_DATE = '2026-05-03'
export const DEMO_HANDLER = '演示助教'

export const processingStatusLabels: Record<
  ProcessingStatus,
  { label: string; colorClass: string; textClass: string }
> = {
  pending: {
    label: '待核验',
    colorClass: 'bg-primary',
    textClass: 'text-primary',
  },
  conflict: {
    label: '疑似冲突',
    colorClass: 'bg-danger',
    textClass: 'text-danger',
  },
  manual_review: {
    label: '需人工确认',
    colorClass: 'bg-warning',
    textClass: 'text-warning',
  },
  processed: {
    label: '已处理',
    colorClass: 'bg-success',
    textClass: 'text-success',
  },
}

export const triggerSourceLabels: Record<TriggerSource, string> = {
  schedule_cancelled: '课表取消',
  secondary_booking: '二次安排',
  non_class_occupied: '非上课占用',
  chat_note: '群消息补录',
  manual: '手动录入',
}

export const triggerSourceClasses: Record<TriggerSource, string> = {
  schedule_cancelled: 'border-primary/20 bg-primary/10 text-primary',
  secondary_booking: 'border-success/20 bg-success/10 text-success',
  non_class_occupied: 'border-purple/20 bg-purple/10 text-purple',
  chat_note: 'border-warning/30 bg-warning/10 text-warning',
  manual: 'border-muted/20 bg-muted/10 text-muted',
}

export const assistantConclusionLabels: Record<AssistantConclusion, string> = {
  undecided: '待确认',
  release_confirmed: '确认释放',
  reassigned: '已再分配',
  non_class_occupied: '非上课占用',
  needs_manual_review: '需要人工确认',
}

export const finalStatusLabels: Record<FinalStatus, string> = {
  unconfirmed: '未确认',
  released: '已释放',
  occupied: '仍被占用',
  needs_confirmation: '需继续确认',
}
