import { NextRequest, NextResponse } from 'next/server'

// Mock user data - in production this would come from a database
const mockUsers = [
  {
    id: 'cust_123',
    email: 'customer@example.com',
    name: 'John Doe',
    role: 'customer',
    phone: '+1234567890'
  },
  {
    id: 'clean_456',
    email: 'cleaner@example.com',
    name: 'Jane Smith',
    role: 'cleaner',
    phone: '+0987654321'
  }
]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, email, password, name, phone, role } = body
    
    if (action === 'login') {
      // Simple authentication - in production use proper password hashing
      const user = mockUsers.find(u => u.email === email)
      
      if (!user) {
        return NextResponse.json(
          { success: false, error: 'Invalid credentials' },
          { status: 401 }
        )
      }
      
      // In production, verify password hash
      return NextResponse.json({
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
          },
          token: 'mock_jwt_token_' + user.id
        },
        message: 'Login successful'
      })
    }
    
    if (action === 'register') {
      // Validate required fields
      const requiredFields = ['email', 'password', 'name', 'role']
      for (const field of requiredFields) {
        if (!body[field]) {
          return NextResponse.json(
            { success: false, error: `${field} is required` },
            { status: 400 }
          )
        }
      }
      
      // Check if user already exists
      const existingUser = mockUsers.find(u => u.email === email)
      if (existingUser) {
        return NextResponse.json(
          { success: false, error: 'User already exists' },
          { status: 409 }
        )
      }
      
      // In production, hash password and save to database
      const newUser = {
        id: 'user_' + Date.now(),
        email,
        name,
        phone: phone || '',
        role
      }
      
      return NextResponse.json({
        success: true,
        data: {
          user: newUser,
          token: 'mock_jwt_token_' + newUser.id
        },
        message: 'Registration successful'
      })
    }
    
    return NextResponse.json(
      { success: false, error: 'Invalid action' },
      { status: 400 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Invalid request data' },
      { status: 400 }
    )
  }
}