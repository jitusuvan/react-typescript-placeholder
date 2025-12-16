interface AvatarProps {
  src?: string
  alt?: string
  name?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'circular' | 'rounded' | 'square'
  className?: string
}

export default function Avatar({ 
  src, 
  alt, 
  name, 
  size = 'md', 
  variant = 'circular', 
  className = '' 
}: AvatarProps) {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl'
  }

  const variants = {
    circular: 'rounded-full',
    rounded: 'rounded-lg',
    square: 'rounded-none'
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getBackgroundColor = (name: string) => {
    const colors = [
      'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500',
      'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-gray-500'
    ]
    const index = name.charCodeAt(0) % colors.length
    return colors[index]
  }

  if (src) {
    return (
      <img
        src={src}
        alt={alt || name}
        className={`${sizes[size]} ${variants[variant]} object-cover ${className}`}
      />
    )
  }

  if (name) {
    return (
      <div
        className={`${sizes[size]} ${variants[variant]} ${getBackgroundColor(name)} flex items-center justify-center text-white font-medium ${className}`}
      >
        {getInitials(name)}
      </div>
    )
  }

  return (
    <div className={`${sizes[size]} ${variants[variant]} bg-gray-300 flex items-center justify-center ${className}`}>
      <svg className="w-1/2 h-1/2 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
      </svg>
    </div>
  )
}