'use client'

import { Star, MapPin, Clock } from 'lucide-react'

interface Cleaner {
  id: number
  name: string
  rating: number
  jobs: number
  image: string
  specialties: string[]
  responseTime: string
}

interface CleanerCardProps {
  cleaner: Cleaner
}

export default function CleanerCard({ cleaner }: CleanerCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6">
      <div className="flex items-start space-x-4">
        <img 
          src={cleaner.image} 
          alt={cleaner.name}
          className="w-20 h-20 rounded-full object-cover"
        />
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-1">{cleaner.name}</h3>
          <div className="flex items-center mb-2">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="ml-1 font-semibold">{cleaner.rating}</span>
            <span className="text-gray-500 ml-2">({cleaner.jobs} jobs)</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <Clock className="w-4 h-4 mr-1" />
            Responds in {cleaner.responseTime}
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {cleaner.specialties.map((specialty, index) => (
              <span 
                key={index}
                className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs"
              >
                {specialty}
              </span>
            ))}
          </div>
          <button className="btn-primary w-full">
            Book {cleaner.name.split(' ')[0]}
          </button>
        </div>
      </div>
    </div>
  )
}