import type { LucideIcon } from 'lucide-react'
import { cn } from '../lib/cn'

interface StatsCardProps {
  label: string
  value: number
  icon: LucideIcon
  active: boolean
  colorClass: string
  softClass: string
  onClick: () => void
}

export function StatsCard({
  label,
  value,
  icon: Icon,
  active,
  colorClass,
  softClass,
  onClick,
}: StatsCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full rounded-lg border border-line bg-surface p-4 text-left shadow-sm transition-all hover:shadow-md',
        active && 'ring-2 ring-primary',
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted">{label}</p>
          <p className={cn('mt-1 text-3xl font-bold', colorClass)}>{value}</p>
        </div>
        <div className={cn('flex h-12 w-12 items-center justify-center rounded-full', softClass)}>
          <Icon className={cn('h-6 w-6', colorClass)} aria-hidden="true" />
        </div>
      </div>
    </button>
  )
}
