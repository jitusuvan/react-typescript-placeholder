import { useState, type ReactNode } from 'react'

interface AccordionItemProps {
  title: string
  children: ReactNode
  isOpen?: boolean
  onToggle?: () => void
}

interface AccordionProps {
  items: { title: string; content: ReactNode }[]
  allowMultiple?: boolean
  variant?: 'default' | 'bordered' | 'shadow'
  className?: string
}

function AccordionItem({ title, children, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full px-4 py-3 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
        onClick={onToggle}
      >
        <span className="font-medium">{title}</span>
        <svg
          className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-4 pb-3 text-gray-600">
          {children}
        </div>
      )}
    </div>
  )
}

export default function Accordion({ items, allowMultiple = false, variant = 'default', className = '' }: AccordionProps) {
  const [openItems, setOpenItems] = useState<number[]>([])

  const variants = {
    default: 'bg-white border border-gray-200 rounded-lg',
    bordered: 'bg-white border-2 border-gray-300 rounded-lg',
    shadow: 'bg-white shadow-lg rounded-lg'
  }

  const toggleItem = (index: number) => {
    if (allowMultiple) {
      setOpenItems(prev => 
        prev.includes(index) 
          ? prev.filter(i => i !== index)
          : [...prev, index]
      )
    } else {
      setOpenItems(prev => prev.includes(index) ? [] : [index])
    }
  }

  return (
    <div className={`${variants[variant]} overflow-hidden ${className}`}>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          isOpen={openItems.includes(index)}
          onToggle={() => toggleItem(index)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  )
}