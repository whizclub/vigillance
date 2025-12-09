import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    // Clear any session/auth data if needed
    return NextResponse.json({ message: 'Logged out successfully' })
}
