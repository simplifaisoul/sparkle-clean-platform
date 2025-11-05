'use client'

import { useState } from 'react'
import { Search, MapPin, Calendar, Clock, Star, Users, Sparkles } from 'lucide-react'
import Header from '@/components/Header'
import BookingForm from '@/components/BookingForm'
import CleanerCard from '@/components/CleanerCard'

export default function HomePage() {
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [selectedService, setSelectedService] = useState('')

  const services = [
    { id: 'standard', name: 'Standard Cleaning', price: '25-35', duration: '2-3 hours' },
    { id: 'deep', name: 'Deep Cleaning', price: '40-60', duration: '4-6 hours' },
    { id: 'move', name: 'Move In/Out', price: '50-80', duration: '4-8 hours' },
    { id: 'post', name: 'Post-Construction', price: '60-100', duration: '6-10 hours' },
  ]

  const featuredCleaners = [
    {
      id: 1,
      name: 'Maria Rodriguez',
      rating: 4.9,
      jobs: 342,
      image: '/api/placeholder/100/100',
      specialties: ['Standard', 'Deep Clean'],
      responseTime: '30 min'
    },
    {
      id: 2,
      name: 'James Chen',
      rating: 4.8,
      jobs: 278,
      image: '/api/placeholder/100/100',
      specialties: ['Deep Clean', 'Post-Construction'],
      responseTime: '45 min'
    },
    {
      id: 3,
      name: 'Sarah Johnson',
      rating: 5.0,
      jobs: 156,
      image: '/api/placeholder/100/100',
      specialties: ['Standard', 'Move In/Out'],
      responseTime: '15 min'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <Sparkles className="w-16 h-16" />
          </div>
          <h1 className="text-5xl font-bold mb-6">SparkleClean</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book trusted, professional cleaners in your area. Instant booking, transparent pricing, and satisfaction guaranteed.
          </p>
          <button 
            onClick={() => setShowBookingForm(true)}
            className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4"
          >
            Book a Cleaner Now
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Choose Your Cleaning Service</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div 
                key={service.id}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => {
                  setSelectedService(service.id)
                  setShowBookingForm(true)
                }}
              >
                <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-4">${service.price}/hour</p>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  {service.duration}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Book Online</h3>
              <p className="text-gray-600">Select your service, date, and time in just a few clicks</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Get Matched</h3>
              <p className="text-gray-600">We'll connect you with a top-rated cleaner in your area</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Enjoy & Review</h3>
              <p className="text-gray-600">Relax in your clean space and rate your experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cleaners */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Top-Rated Cleaners</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCleaners.map((cleaner) => (
              <CleanerCard key={cleaner.id} cleaner={cleaner} />
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Modal */}
      {showBookingForm && (
        <BookingForm 
          onClose={() => setShowBookingForm(false)}
          selectedService={selectedService}
        />
      )}
    </div>
  )
}