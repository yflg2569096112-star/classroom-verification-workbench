import { AIPreview } from './AIPreview'
import {
  assistantConclusionLabels,
  finalStatusLabels,
  processingStatusLabels,
} from '../constants/labels'
import type { VerificationRecord } from '../types'

interface RecordDetailProps {
  record: VerificationRecord
}

export function RecordDetail({ record }: RecordDetailProps) {
  return (
    <div className="border-t border-line bg-page px-4 pb-4">
      <div className="space-y-4 pt-4">
        <div className="grid gap-4 lg:grid-cols-2">
          <section>
            <h4 className="mb-2 text-sm font-medium text-main">基本信息</h4>
            <dl className="space-y-1 text-sm">
              <Info label="教室" value={record.classroom} />
              <Info label="日期" value={record.date} />
              <Info label="时间段" value={record.timeSlot} />
              <Info label="使用对象" value={record.currentUseObject} />
              <Info label="课程 / 用途" value={record.courseName} />
            </dl>
          </section>
          <section>
            <h4 className="mb-2 text-sm font-medium text-main">状态流转</h4>
            <dl className="space-y-1 text-sm">
              <Info label="处理状态" value={processingStatusLabels[record.processingStatus].label} />
              <Info
                label="助教结论"
                value={assistantConclusionLabels[record.assistantConclusion]}
              />
              <Info label="最终状态" value={finalStatusLabels[record.finalStatus]} />
              {record.handler && <Info label="处理人" value={record.handler} />}
              {record.handleTime && <Info label="处理时间" value={record.handleTime} />}
            </dl>
          </section>
        </div>

        <section>
          <h4 className="mb-2 text-sm font-medium text-main">来源信息</h4>
          <p className="rounded-lg border border-line bg-surface p-3 text-sm leading-6 text-main">
            {record.originalInfo}
          </p>
        </section>

        <AIPreview aiConclusion={record.aiConclusion} infoGaps={record.infoGaps} />

        {record.remarks && (
          <section>
            <h4 className="mb-2 text-sm font-medium text-main">处理备注</h4>
            <p className="text-sm leading-6 text-muted">{record.remarks}</p>
          </section>
        )}
      </div>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <dt className="min-w-24 text-muted">{label}：</dt>
      <dd className="text-main">{value}</dd>
    </div>
  )
}
