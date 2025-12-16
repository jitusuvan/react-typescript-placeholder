import { type ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  shadow?: 'sm' | 'md' | 'lg' | 'xl'
}

export default function Card({ 
  children, 
  className = '', 
  hover = true,
  shadow = 'lg'
}: CardProps) {
  const shadows = {
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-2xl'
  }
  
  const hoverClasses = hover 
    ? 'hover:shadow-3xl transition-all duration-500 hover:-translate-y-2' 
    : ''
  
  return (
    <div className={`max-w-sm mx-auto bg-white rounded-3xl ${shadows[shadow]} overflow-hidden border border-gray-100 backdrop-blur-sm group ${hoverClasses} ${className}`}>
      {children}
    </div>
  )
}