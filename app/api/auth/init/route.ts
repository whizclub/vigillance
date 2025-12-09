import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import User from '@/models/User'
import { hashPassword } from '@/lib/auth'

// Create default super admin if not exists
export async function GET(request: NextRequest) {
    try {
        await dbConnect()

        // Check if super admin exists
        const existingSuperAdmin = await User.findOne({ role: 'SUPER_ADMIN' })

        if (existingSuperAdmin) {
            return NextResponse.json({
                message: 'Super admin already exists',
                email: existingSuperAdmin.email
            })
        }

        // Create default super admin
        const defaultPassword = 'SuperAdmin123!'
        const hashedPassword = await hashPassword(defaultPassword)

        const superAdmin = await User.create({
            email: 'superadmin@apvigilance.gov.in',
            password: hashedPassword,
            role: 'SUPER_ADMIN',
            name: 'Super Administrator',
            contactNumber: '+91 9999999999',
            isBlocked: false
        })

        return NextResponse.json({
            message: 'Super admin created successfully',
            credentials: {
                email: 'superadmin@apvigilance.gov.in',
                password: defaultPassword
            }
        })
    } catch (error) {
        console.error('Init error:', error)
        return NextResponse.json(
            { message: 'Error initializing super admin' },
            { status: 500 }
        )
    }
}
