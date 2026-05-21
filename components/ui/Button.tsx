import Link from 'next/link'
import type { Route } from 'next'
import { cn } from '@/lib/utils/cn'

type ButtonVariant = 'primary' | 'secondary' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  href?: Route | string
  target?: string
  rel?: string
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:   'btn-primary',
  secondary: 'btn-secondary',
  outline:   'btn-outline',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'text-sm py-2 px-4',
  md: '',
  lg: 'text-lg py-4 px-8',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  href,
  target,
  rel,
  ...props
}: ButtonProps) {
  const classes = cn(VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)

  if (href) {
    return (
      <Link href={href as Route} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
