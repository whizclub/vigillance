import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Shift from '@/models/Shift'
import Attendance from '@/models/Attendance'

// GET all shifts
export async function GET(request: NextRequest) {
    try {
        await dbConnect()

        const { searchParams } = new URL(request.url)
        const districtId = searchParams.get('districtId')
        const date = searchParams.get('date')

        const query: any = {}
        if (districtId) query.district = districtId
        if (date) {
            const startDate = new Date(date)
            startDate.setHours(0, 0, 0, 0)
            const endDate = new Date(date)
            endDate.setHours(23, 59, 59, 999)
            query.date = { $gte: startDate, $lte: endDate }
        }

        const shifts = await Shift.find(query)
            .populate('staff')
            .populate('district')
            .populate('assignedBy', 'name email')
            .sort({ date: -1, startTime: -1 })

        return NextResponse.json({ shifts })
    } catch (error) {
        console.error('Shifts GET error:', error)
        return NextResponse.json(
            { message: 'Error fetching shifts' },
            { status: 500 }
        )
    }
}

// CREATE new shift
export async function POST(request: NextRequest) {
    try {
        await dbConnect()
        const body = await request.json()

        const { staffId, shiftType, date, districtId, assignedById } = body

        if (!staffId || !shiftType || !date || !districtId || !assignedById) {
            return NextResponse.json(
                { message: 'All fields are required' },
                { status: 400 }
            )
        }

        // Calculate shift times
        const shiftDate = new Date(date)
        const startTime = new Date(shiftDate)
        const endTime = new Date(shiftDate)

        if (shiftType === 'MORNING') {
            // Morning: 8 AM - 8 PM
            startTime.setHours(8, 0, 0, 0)
            endTime.setHours(20, 0, 0, 0)
        } else {
            // Night: 8 PM - 8 AM next day
            startTime.setHours(20, 0, 0, 0)
            endTime.setDate(endTime.getDate() + 1)
            endTime.setHours(8, 0, 0, 0)
        }

        const shift = await Shift.create({
            staff: staffId,
            shiftType,
            date: shiftDate,
            startTime,
            endTime,
            district: districtId,
            assignedBy: assignedById
        })

        await shift.populate('staff')

        return NextResponse.json({
            message: 'Shift created successfully',
            shift
        }, { status: 201 })
    } catch (error) {
        console.error('Shift POST error:', error)
        return NextResponse.json(
            { message: 'Error creating shift' },
            { status: 500 }
        )
    }
}

// DELETE shift
export async function DELETE(request: NextRequest) {
    try {
        await dbConnect()
        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json(
                { message: 'Shift ID is required' },
                { status: 400 }
            )
        }

        // Also delete associated attendance
        await Attendance.deleteMany({ shift: id })
        const shift = await Shift.findByIdAndDelete(id)

        if (!shift) {
            return NextResponse.json(
                { message: 'Shift not found' },
                { status: 404 }
            )
        }

        return NextResponse.json({
            message: 'Shift deleted successfully'
        })
    } catch (error) {
        console.error('Shift DELETE error:', error)
        return NextResponse.json(
            { message: 'Error deleting shift' },
            { status: 500 }
        )
    }
}
