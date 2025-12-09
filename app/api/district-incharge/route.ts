import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import User from '@/models/User'
import { hashPassword, generatePassword } from '@/lib/auth'

// GET all district incharges
export async function GET(request: NextRequest) {
    try {
        await dbConnect()
        const incharges = await User.find({ role: 'DISTRICT_INCHARGE' })
            .populate('district')
            .sort({ createdAt: -1 })

        return NextResponse.json({ incharges })
    } catch (error) {
        console.error('District Incharge GET error:', error)
        return NextResponse.json(
            { message: 'Error fetching district incharges' },
            { status: 500 }
        )
    }
}

// CREATE new district incharge
export async function POST(request: NextRequest) {
    try {
        await dbConnect()
        const body = await request.json()

        const { name, email, contactNumber, districtId, createdById } = body

        if (!name || !email || !districtId) {
            return NextResponse.json(
                { message: 'Name, email, and district are required' },
                { status: 400 }
            )
        }

        // Check if email already exists
        const existingUser = await User.findOne({ email: email.toLowerCase() })
        if (existingUser) {
            return NextResponse.json(
                { message: 'Email already exists' },
                { status: 409 }
            )
        }

        // Generate password
        const generatedPassword = generatePassword(10)
        const hashedPassword = await hashPassword(generatedPassword)

        const incharge = await User.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            contactNumber,
            district: districtId,
            role: 'DISTRICT_INCHARGE',
            createdBy: createdById,
            isBlocked: false
        })

        // Populate district for response
        await incharge.populate('district')

        return NextResponse.json({
            message: 'District Incharge created successfully',
            incharge,
            credentials: {
                email: email.toLowerCase(),
                password: generatedPassword
            }
        }, { status: 201 })
    } catch (error: any) {
        console.error('District Incharge POST error:', error)
        return NextResponse.json(
            { message: 'Error creating district incharge' },
            { status: 500 }
        )
    }
}
