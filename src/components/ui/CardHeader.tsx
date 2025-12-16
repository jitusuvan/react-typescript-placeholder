import { type ReactNode } from 'react'

interface CardHeaderProps {
  children: ReactNode
  gradient?: string
  height?: string
  animated?: boolean
}

export default function CardHeader({ 
  children, 
  gradient = 'linear-gradient(135deg, #fb923c 0%, #ef4444 50%, #ec4899 100%)',
  height = 'h-40',
  animated = true
}: CardHeaderProps) {
  return (
    <div 
      className={`relative ${height} flex items-center justify-center overflow-hidden`}
      style={{ background: gradient }}
    >
      {animated && (
        <div className="absolute inset-0 from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
      )}
      {children}
    </div>
  )
}