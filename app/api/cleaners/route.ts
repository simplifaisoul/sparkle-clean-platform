import { NextRequest, NextResponse } from 'next/server'

// Mock data - in production this would come from a database
const mockCleaners = [
  {
    id: 1,
    name: 'Maria Rodriguez',
    rating: 4.9,
    jobs: 342,
    specialties: ['Standard', 'Deep Clean'],
    responseTime: '30 min',
    available: true,
    location: 'Downtown',
    hourlyRate: 35
  },
  {
    id: 2,
    name: 'James Chen',
    rating: 4.8,
    jobs: 278,
    specialties: ['Deep Clean', 'Post-Construction'],
    responseTime: '45 min',
    available: true,
    location: 'Midtown',
    hourlyRate: 45
  },
  {
    id: 3,
    name: 'Sarah Johnson',
    rating: 5.0,
    jobs: 156,
    specialties: ['Standard', 'Move In/Out'],
    responseTime: '15 min',
    available: false,
    location: 'Uptown',
    hourlyRate: 40
  }
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const location = searchParams.get('location')
  const service = searchParams.get('service')
  
  let filteredCleaners = mockCleaners
  
  if (location) {
    filteredCleaners = filteredCleaners.filter(cleaner => 
      cleaner.location.toLowerCase().includes(location.toLowerCase())
    )
  }
  
  if (service) {
    filteredCleaners = filteredCleaners.filter(cleaner => 
      cleaner.specialties.some(specialty => 
        specialty.toLowerCase().includes(service.toLowerCase())
      )
    )
  }
  
  return NextResponse.json({
    success: true,
    data: filteredCleaners
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'specialties', 'hourlyRate']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `${field} is required` },
          { status: 400 }
        )
      }
    }
    
    // In production, save to database
    const newCleaner = {
      id: mockCleaners.length + 1,
      ...body,
      rating: 0,
      jobs: 0,
      responseTime: '1 hour',
      available: true,
      createdAt: new Date().toISOString()
    }
    
    return NextResponse.json({
      success: true,
      data: newCleaner,
      message: 'Cleaner application submitted successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Invalid request data' },
      { status: 400 }
    )
  }
}