import { type ReactNode } from 'react'

interface BootstrapCardProps {
  children: ReactNode
  className?: string
  header?: ReactNode
  footer?: ReactNode
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark'
}

export default function BootstrapCard({ 
  children, 
  className = '', 
  header,
  footer,
  variant 
}: BootstrapCardProps) {
  const variantClass = variant ? `border-${variant}` : ''
  
  return (
    <div className={`card ${variantClass} ${className}`}>
      {header && (
        <div className={`card-header ${variant ? `bg-${variant} text-white` : ''}`}>
          {header}
        </div>
      )}
      <div className="card-body">
        {children}
      </div>
      {footer && (
        <div className="card-footer">
          {footer}
        </div>
      )}
    </div>
  )
}