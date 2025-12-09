import { NextRequest, NextResponse } from 'next/server'
import { validateCredentials } from '@/lib/credentials'

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json()

        if (!email || !password) {
            return NextResponse.json(
                { message: 'Email and password are required' },
                { status: 400 }
            )
        }

        // Validate credentials
        const userData = validateCredentials(email, password)

        if (!userData) {
            return NextResponse.json(
                { message: 'Invalid credentials' },
                { status: 401 }
            )
        }

        return NextResponse.json({
            message: 'Login successful',
            user: userData
        })
    } catch (error) {
        console.error('Login error:', error)
        return NextResponse.json(
            { message: 'Internal server error' },
            { status: 500 }
        )
    }
}
