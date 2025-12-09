import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Staff from '@/models/Staff'

// GET all staff or staff by district
export async function GET(request: NextRequest) {
    try {
        await dbConnect()

        const { searchParams } = new URL(request.url)
        const districtId = searchParams.get('districtId')

        const query = districtId ? { district: districtId } : {}
        const staff = await Staff.find(query)
            .populate('district')
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 })

        return NextResponse.json({ staff })
    } catch (error) {
        console.error('Staff GET error:', error)
        return NextResponse.json(
            { message: 'Error fetching staff' },
            { status: 500 }
        )
    }
}

// CREATE new staff
export async function POST(request: NextRequest) {
    try {
        await dbConnect()
        const body = await request.json()

        const { name, photo, designation, description, districtId, cluster, createdById } = body

        if (!name || !photo || !designation || !description || !districtId || !createdById) {
            return NextResponse.json(
                { message: 'All fields are required' },
                { status: 400 }
            )
        }

        const staff = await Staff.create({
            name,
            photo,
            designation,
            description,
            district: districtId,
            cluster,
            createdBy: createdById
        })

        await staff.populate('district')

        return NextResponse.json({
            message: 'Staff created successfully',
            staff
        }, { status: 201 })
    } catch (error) {
        console.error('Staff POST error:', error)
        return NextResponse.json(
            { message: 'Error creating staff' },
            { status: 500 }
        )
    }
}

// UPDATE staff
export async function PUT(request: NextRequest) {
    try {
        await dbConnect()
        const body = await request.json()

        const { id, name, photo, designation, description, cluster } = body

        if (!id) {
            return NextResponse.json(
                { message: 'Staff ID is required' },
                { status: 400 }
            )
        }

        const staff = await Staff.findByIdAndUpdate(
            id,
            { name, photo, designation, description, cluster },
            { new: true, runValidators: true }
        ).populate('district')

        if (!staff) {
            return NextResponse.json(
                { message: 'Staff not found' },
                { status: 404 }
            )
        }

        return NextResponse.json({
            message: 'Staff updated successfully',
            staff
        })
    } catch (error) {
        console.error('Staff PUT error:', error)
        return NextResponse.json(
            { message: 'Error updating staff' },
            { status: 500 }
        )
    }
}

// DELETE staff
export async function DELETE(request: NextRequest) {
    try {
        await dbConnect()
        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json(
                { message: 'Staff ID is required' },
                { status: 400 }
            )
        }

        const staff = await Staff.findByIdAndDelete(id)

        if (!staff) {
            return NextResponse.json(
                { message: 'Staff not found' },
                { status: 404 }
            )
        }

        return NextResponse.json({
            message: 'Staff deleted successfully'
        })
    } catch (error) {
        console.error('Staff DELETE error:', error)
        return NextResponse.json(
            { message: 'Error deleting staff' },
            { status: 500 }
        )
    }
}
