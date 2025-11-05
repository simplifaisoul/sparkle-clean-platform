'use client'

import { useState, useEffect } from 'react'
import { Calendar, Clock, MapPin, DollarSign, CheckCircle, XCircle } from 'lucide-react'

interface Booking {
  id: number
  service: string
  date: string
  time: string
  address: string
  status: string
  price: number
  duration: string
  cleanerName?: string
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      // In a real app, get customer ID from auth context
      const customerId = 'cust_123'
      const response = await fetch(`/api/bookings?customerId=${customerId}`)
      const data = await response.json()
      
      if (data.success) {
        setBookings(data.data)
      }
    } catch (error) {
      console.error('Error fetching bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
      case 'completed':
        return <CheckCircle className="w-4 h-4" />
      case 'cancelled':
        return <XCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">Loading bookings...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">My Bookings</h1>
        
        {bookings.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <h2 className="text-2xl font-semibold mb-4">No bookings yet</h2>
            <p className="text-gray-600 mb-6">Book your first cleaning service to get started!</p>
            <a href="/" className="btn-primary">
              Book a Cleaner
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{booking.service}</h3>
                    <div className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                      {getStatusIcon(booking.status)}
                      <span className="capitalize">{booking.status}</span>
                    </div>
                  </div>
                  <div className="text-right mt-4 md:mt-0">
                    <div className="text-2xl font-bold text-primary-600">${booking.price}</div>
                    <div className="text-sm text-gray-500">{booking.duration}</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{new Date(booking.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>{booking.time}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{booking.address}</span>
                    </div>
                    {booking.cleanerName && (
                      <div className="text-gray-600">
                        <strong>Cleaner:</strong> {booking.cleanerName}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex space-x-4">
                  {booking.status === 'pending' && (
                    <>
                      <button className="btn-secondary">Cancel Booking</button>
                      <button className="btn-primary">Modify Booking</button>
                    </>
                  )}
                  {booking.status === 'confirmed' && (
                    <>
                      <button className="btn-secondary">Contact Cleaner</button>
                      <button className="btn-primary">Reschedule</button>
                    </>
                  )}
                  {booking.status === 'completed' && (
                    <>
                      <button className="btn-secondary">Book Again</button>
                      <button className="btn-primary">Leave Review</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}