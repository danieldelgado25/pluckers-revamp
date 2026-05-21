import type { NewsCategory } from '@/lib/types'
import { cn } from '@/lib/utils/cn'

type BadgeVariant = 'default' | 'category'

interface BadgeProps {
  children?: React.ReactNode
  variant?: BadgeVariant
  category?: NewsCategory
  className?: string
}

const CATEGORY_STYLES: Record<NewsCategory, string> = {
  promotion:    'bg-brand-yellow/20 text-brand-black border-brand-yellow/40',
  event:        'bg-brand-blue/10 text-brand-blue border-brand-blue/30',
  'new-item':   'bg-brand-orange/15 text-brand-orange border-brand-orange/30',
  'giving-back':'bg-emerald-50 text-emerald-800 border-emerald-200',
  announcement: 'bg-brand-gray-light text-brand-gray-dark border-gray-200',
}

const CATEGORY_LABELS: Record<NewsCategory, string> = {
  promotion:    'Promotion',
  event:        'Event',
  'new-item':   'New Item',
  'giving-back':'Giving Back',
  announcement: 'Announcement',
}

export default function Badge({
  children,
  variant = 'default',
  category,
  className,
}: BadgeProps) {
  const label = variant === 'category' && category
    ? CATEGORY_LABELS[category]
    : children

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border',
        variant === 'category' && category
          ? CATEGORY_STYLES[category]
          : 'bg-brand-gray-light text-brand-gray-dark border-gray-200',
        className,
      )}
    >
      {label}
    </span>
  )
}
