import Badge from './Badge'

interface ChefCardProps {
  name: string
  cuisine: string
  rating: number
  price: number
  image: string
  specialties: string[]
}

export default function ChefCard({ name, cuisine, rating, price, image, specialties }: ChefCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="h-48 bg-gray-200 flex items-center justify-center text-6xl">
        {image}
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
          <Badge color="success">{rating}⭐</Badge>
        </div>
        <p className="text-orange-600 font-medium mb-3">{cuisine} Specialist</p>
        <div className="flex flex-wrap gap-1 mb-4">
          {specialties.map((specialty, index) => (
            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
              {specialty}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">${price}/hour</span>
          <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </div>
  )
}