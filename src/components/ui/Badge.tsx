import { type ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  variant?: 'solid' | 'outline' | 'dot'
  className?: string
}

export default function Badge({ children, color = 'primary', size = 'md', variant = 'solid', className = '' }: BadgeProps) {
  const colors = {
    primary: variant === 'solid' ? 'bg-blue-500 text-white' : 'border-blue-500 text-blue-500',
    secondary: variant === 'solid' ? 'bg-gray-500 text-white' : 'border-gray-500 text-gray-500',
    success: variant === 'solid' ? 'bg-green-500 text-white' : 'border-green-500 text-green-500',
    danger: variant === 'solid' ? 'bg-red-500 text-white' : 'border-red-500 text-red-500',
    warning: variant === 'solid' ? 'bg-yellow-500 text-white' : 'border-yellow-500 text-yellow-500',
    info: variant === 'solid' ? 'bg-cyan-500 text-white' : 'border-cyan-500 text-cyan-500',
    light: variant === 'solid' ? 'bg-gray-100 text-gray-800' : 'border-gray-300 text-gray-600',
    dark: variant === 'solid' ? 'bg-gray-800 text-white' : 'border-gray-800 text-gray-800'
  }
  
  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  }
  
  const dotColors = {
    primary: 'bg-blue-500',
    secondary: 'bg-gray-500',
    success: 'bg-green-500',
    danger: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-cyan-500',
    light: 'bg-gray-300',
    dark: 'bg-gray-800'
  }
  
  if (variant === 'dot') {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <span className={`w-2 h-2 rounded-full ${dotColors[color]}`}></span>
        <span className={sizes[size]}>{children}</span>
      </div>
    )
  }
  
  const baseClasses = 'inline-flex items-center font-medium rounded-full'
  const variantClasses = variant === 'outline' ? 'border bg-transparent' : ''
  
  return (
    <span className={`${baseClasses} ${variantClasses} ${colors[color]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  )
}