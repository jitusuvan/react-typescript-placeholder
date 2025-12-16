import { useState, type ReactNode } from 'react'

interface TabItem {
  id: string
  label: string
  content: ReactNode
}

interface TabsProps {
  items: TabItem[]
  defaultTab?: string
  variant?: 'default' | 'pills' | 'underline'
  className?: string
}

export default function Tabs({ items, defaultTab, variant = 'default', className = '' }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || items[0]?.id)

  const variants = {
    default: {
      container: 'border-b border-gray-200',
      tab: 'px-4 py-2 border-b-2 border-transparent hover:border-gray-300',
      activeTab: 'border-blue-500 text-blue-600'
    },
    pills: {
      container: 'bg-gray-100 p-1 rounded-lg',
      tab: 'px-4 py-2 rounded-md hover:bg-gray-200',
      activeTab: 'bg-white shadow-sm text-blue-600'
    },
    underline: {
      container: '',
      tab: 'px-4 py-2 border-b-2 border-transparent hover:text-gray-700',
      activeTab: 'border-blue-500 text-blue-600'
    }
  }

  return (
    <div className={className}>
      <div className={`flex ${variants[variant].container}`}>
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`${variants[variant].tab} ${
              activeTab === item.id ? variants[variant].activeTab : 'text-gray-500'
            } transition-colors`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-4">
        {items.find(item => item.id === activeTab)?.content}
      </div>
    </div>
  )
}