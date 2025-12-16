import { useState, useRef, useEffect, type ReactNode } from 'react'

interface DropdownItem {
  label: string
  value: string
  icon?: ReactNode
  disabled?: boolean
}

interface DropdownProps {
  items: DropdownItem[]
  placeholder?: string
  onSelect: (item: DropdownItem) => void
  className?: string
}

export default function Dropdown({ items, placeholder = 'Select option', onSelect, className = '' }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState<DropdownItem | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (item: DropdownItem) => {
    if (!item.disabled) {
      setSelected(item)
      setIsOpen(false)
      onSelect(item)
    }
  }

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 text-left bg-white border border-gray-300 rounded-lg hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <div className="flex justify-between items-center">
          <span className={selected ? 'text-gray-900' : 'text-gray-500'}>
            {selected ? selected.label : placeholder}
          </span>
          <svg className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => handleSelect(item)}
              disabled={item.disabled}
              className={`w-full px-4 py-2 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${
                item.disabled ? 'text-gray-400 cursor-not-allowed' : 'text-gray-900'
              }`}
            >
              <div className="flex items-center gap-2">
                {item.icon}
                {item.label}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}