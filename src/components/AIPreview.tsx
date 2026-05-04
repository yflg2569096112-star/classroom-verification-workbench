interface AIPreviewProps {
  aiConclusion: string
  infoGaps: string[]
}

export function AIPreview({ aiConclusion, infoGaps }: AIPreviewProps) {
  return (
    <section className="rounded-lg border border-primary/20 bg-surface p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded bg-primary px-2 py-0.5 text-xs font-medium text-white">
          AI 能力预览
        </span>
        <span className="text-xs text-muted">模拟输出，未接入真实 AI</span>
      </div>
      <h4 className="mb-2 text-sm font-medium text-main">AI 多源匹配结论</h4>
      <p className="mb-3 text-sm leading-6 text-muted">{aiConclusion}</p>

      <h4 className="mb-2 text-sm font-medium text-main">信息缺口</h4>
      {infoGaps.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {infoGaps.map((gap) => (
            <span
              key={gap}
              className="rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-xs font-medium text-warning"
            >
              {gap}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">无</p>
      )}
    </section>
  )
}
