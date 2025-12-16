interface RatingProps {
  rating: number
  maxRating?: number
  reviews?: number
  showReviews?: boolean
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
}

export default function Rating({ 
  rating, 
  maxRating = 5, 
  reviews, 
  showReviews = true,
  size = 'md',
  animated = false
}: RatingProps) {
  const sizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-xl'
  }
  
  return (
    <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
      <div className="flex items-center space-x-1">
        {[...Array(maxRating)].map((_, i) => (
          <span 
            key={i} 
            className={`text-yellow-400 ${sizes[size]} ${animated ? 'animate-pulse' : ''}`}
            style={animated ? {animationDelay: `${i * 0.1}s`} : {}}
          >
            {i < rating ? '⭐' : '☆'}
          </span>
        ))}
      </div>
      {showReviews && reviews && (
        <span className="text-sm font-medium text-gray-700">
          {rating}/{maxRating} ({reviews.toLocaleString()})
        </span>
      )}
    </div>
  )
}