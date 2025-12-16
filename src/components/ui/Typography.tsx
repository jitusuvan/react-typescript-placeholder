import { type ReactNode } from 'react'

interface TypographyProps {
  children: ReactNode
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption'
  color?: 'primary' | 'secondary' | 'muted' | 'white'
  className?: string
}

export default function Typography({ 
  children, 
  variant = 'body', 
  color = 'primary',
  className = ''
}: TypographyProps) {
  const variants = {
    h1: 'text-3xl font-black tracking-tight',
    h2: 'text-2xl font-bold',
    h3: 'text-xl font-semibold',
    body: 'text-base leading-relaxed',
    caption: 'text-sm'
  }
  
  const colors = {
    primary: 'text-gray-900',
    secondary: 'text-gray-600',
    muted: 'text-gray-500',
    white: 'text-white'
  }
  
  const baseClasses = `${variants[variant]} ${colors[color]} ${className}`
  
  if (variant === 'h1') return <h1 className={baseClasses}>{children}</h1>
  if (variant === 'h2') return <h2 className={baseClasses}>{children}</h2>
  if (variant === 'h3') return <h3 className={baseClasses}>{children}</h3>
  
  return <p className={baseClasses}>{children}</p>
}