export type TriggerSource =
  | 'schedule_cancelled'
  | 'secondary_booking'
  | 'non_class_occupied'
  | 'chat_note'
  | 'manual'

export type ProcessingStatus = 'pending' | 'conflict' | 'manual_review' | 'processed'

export type AssistantConclusion =
  | 'undecided'
  | 'release_confirmed'
  | 'reassigned'
  | 'non_class_occupied'
  | 'needs_manual_review'

export type FinalStatus = 'unconfirmed' | 'released' | 'occupied' | 'needs_confirmation'

export type ActionType = 'release' | 'reassigned' | 'non_class' | 'manual'

export interface VerificationRecord {
  id: string
  recordNumber: string
  triggerSource: TriggerSource
  originalInfo: string
  classroom: string
  date: string
  timeSlot: string
  currentUseObject: string
  courseName: string
  processingStatus: ProcessingStatus
  assistantConclusion: AssistantConclusion
  finalStatus: FinalStatus
  handler?: string
  handleTime?: string
  remarks?: string
  aiConclusion: string
  infoGaps: string[]
}
