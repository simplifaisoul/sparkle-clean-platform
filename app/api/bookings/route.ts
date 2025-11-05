import { NextRequest, NextResponse } from 'next/server'

// Mock data - in production this would come from a database
const mockBookings = [
  {
    id: 1,
    customerId: 'cust_123',
    cleanerId: 1,
    service: 'Standard Cleaning',
    date: '2024-01-15',
    time: '10:00',
    address: '123 Main St',
    status: 'confirmed',
    price: 75,
    duration: '2 hours',
    createdAt: '2024-01-10T10:00:00Z'
  }
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const customerId = searchParams.get('customerId')
  const cleanerId = searchParams.get('cleanerId')
  const status = searchParams.get('status')
  
  let filteredBookings = mockBookings
  
  if (customerId) {
    filteredBookings = filteredBookings.filter(booking => 
      booking.customerId === customerId
    )
  }
  
  if (cleanerId) {
    filteredBookings = filteredBookings.filter(booking => 
      booking.cleanerId === parseInt(cleanerId)
    )
  }
  
  if (status) {
    filteredBookings = filteredBookings.filter(booking => 
      booking.status === status
    )
  }
  
  return NextResponse.json({
    success: true,
    data: filteredBookings
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['customerId', 'service', 'date', 'time', 'address', 'propertySize']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `${field} is required` },
          { status: 400 }
        )
      }
    }
    
    // Calculate price based on service and duration
    const pricing = {
      'Standard Cleaning': { baseRate: 25, duration: 2 },
      'Deep Cleaning': { baseRate: 40, duration: 4 },
      'Move In/Out': { baseRate: 50, duration: 4 },
      'Post-Construction': { baseRate: 60, duration: 6 }
    }
    
    const servicePricing = pricing[body.service] || pricing['Standard Cleaning']
    const estimatedPrice = servicePricing.baseRate * servicePricing.duration
    
    // In production, save to database and match with available cleaner
    const newBooking = {
      id: mockBookings.length + 1,
      ...body,
      status: 'pending',
      price: estimatedPrice,
      duration: `${servicePricing.duration} hours`,
      createdAt: new Date().toISOString()
    }
    
    return NextResponse.json({
      success: true,
      data: newBooking,
      message: 'Booking created successfully. We\'ll match you with a cleaner shortly.'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Invalid request data' },
      { status: 400 }
    )
  }
}