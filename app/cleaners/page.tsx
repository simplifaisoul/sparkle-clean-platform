'use client'

import { useState, useEffect } from 'react'
import { Star, MapPin, Clock, Calendar, DollarSign } from 'lucide-react'

interface Cleaner {
  id: number
  name: string
  rating: number
  jobs: number
  specialties: string[]
  responseTime: string
  available: boolean
  location: string
  hourlyRate: number
}

export default function CleanersPage() {
  const [cleaners, setCleaners] = useState<Cleaner[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    location: '',
    service: '',
    available: false
  })

  useEffect(() => {
    fetchCleaners()
  }, [filters])

  const fetchCleaners = async () => {
    try {
      const params = new URLSearchParams()
      if (filters.location) params.append('location', filters.location)
      if (filters.service) params.append('service', filters.service)
      
      const response = await fetch(`/api/cleaners?${params}`)
      const data = await response.json()
      
      if (data.success) {
        let filteredCleaners = data.data
        if (filters.available) {
          filteredCleaners = filteredCleaners.filter((c: Cleaner) => c.available)
        }
        setCleaners(filteredCleaners)
      }
    } catch (error) {
      console.error('Error fetching cleaners:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBookCleaner = async (cleanerId: number) => {
    // This would open the booking form with pre-selected cleaner
    alert(`Booking cleaner ${cleanerId}. In production, this would open the booking form.`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">Loading cleaners...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">Find Professional Cleaners</h1>
        
        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Location..."
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              value={filters.location}
              onChange={(e) => setFilters({...filters, location: e.target.value})}
            />
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              value={filters.service}
              onChange={(e) => setFilters({...filters, service: e.target.value})}
            >
              <option value="">All Services</option>
              <option value="standard">Standard Cleaning</option>
              <option value="deep">Deep Cleaning</option>
              <option value="move">Move In/Out</option>
              <option value="post">Post-Construction</option>
            </select>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={filters.available}
                onChange={(e) => setFilters({...filters, available: e.target.checked})}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span>Available Now</span>
            </label>
            <button 
              onClick={() => setFilters({ location: '', service: '', available: false })}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cleaners.map((cleaner) => (
            <div key={cleaner.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-1">{cleaner.name}</h3>
                  <div className="flex items-center mb-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="ml-1 font-semibold">{cleaner.rating}</span>
                    <span className="text-gray-500 ml-2">({cleaner.jobs} jobs)</span>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  cleaner.available 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {cleaner.available ? 'Available' : 'Busy'}
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  {cleaner.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  Responds in {cleaner.responseTime}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <DollarSign className="w-4 h-4 mr-2" />
                  ${cleaner.hourlyRate}/hour
                </div>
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

              <button 
                onClick={() => handleBookCleaner(cleaner.id)}
                className="btn-primary w-full"
                disabled={!cleaner.available}
              >
                {cleaner.available ? 'Book Now' : 'Currently Unavailable'}
              </button>
            </div>
          ))}
        </div>

        {cleaners.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No cleaners found matching your criteria.</p>
            <button 
              onClick={() => setFilters({ location: '', service: '', available: false })}
              className="btn-primary mt-4"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}