interface SwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  size?: 'sm' | 'md' | 'lg'
  color?: 'primary' | 'success' | 'warning' | 'danger'
  disabled?: boolean
  className?: string
}

export default function Switch({ 
  checked, 
  onChange, 
  size = 'md', 
  color = 'primary', 
  disabled = false,
  className = '' 
}: SwitchProps) {
  const sizes = {
    sm: { container: 'w-8 h-4', toggle: 'w-3 h-3', translate: 'translate-x-4' },
    md: { container: 'w-11 h-6', toggle: 'w-5 h-5', translate: 'translate-x-5' },
    lg: { container: 'w-14 h-7', toggle: 'w-6 h-6', translate: 'translate-x-7' }
  }

  const colors = {
    primary: 'bg-blue-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    danger: 'bg-red-500'
  }

  return (
    <button
      type="button"
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      className={`${sizes[size].container} ${
        checked ? colors[color] : 'bg-gray-200'
      } relative inline-flex items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
    >
      <span
        className={`${sizes[size].toggle} bg-white rounded-full shadow transform transition-transform ${
          checked ? sizes[size].translate : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}