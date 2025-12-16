import { type ReactNode } from 'react'

interface BreadcrumbItem {
  label: string
  href?: string
  icon?: ReactNode
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  separator?: ReactNode
  className?: string
}

export default function Breadcrumb({ items, separator, className = '' }: BreadcrumbProps) {
  const defaultSeparator = (
    <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
    </svg>
  )

  return (
    <nav className={`flex ${className}`}>
      <ol className="flex items-center space-x-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && (
              <span className="mx-2">
                {separator || defaultSeparator}
              </span>
            )}
            <div className="flex items-center gap-1">
              {item.icon}
              {item.href ? (
                <a 
                  href={item.href} 
                  className={`text-sm ${
                    index === items.length - 1 
                      ? 'text-gray-500 cursor-default' 
                      : 'text-blue-600 hover:text-blue-800'
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <span className="text-sm text-gray-500">{item.label}</span>
              )}
            </div>
          </li>
        ))}
      </ol>
    </nav>
  )
}