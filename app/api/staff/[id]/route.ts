import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Staff from '@/models/Staff'
import Shift from '@/models/Shift'
import Attendance from '@/models/Attendance'

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnect()

        const { id } = await params

        const staff = await Staff.findById(id)
            .populate('district')
            .populate('createdBy', 'name email')

        if (!staff) {
            return NextResponse.json(
                { message: 'Staff not found' },
                { status: 404 }
            )
        }

        // Fetch attendance records
        const attendance = await Attendance.find({ staff: id })
            .populate('shift')
            .sort({ date: -1 })
            .limit(30)

        return NextResponse.json({
            staff,
            attendance
        })
    } catch (error) {
        console.error('Staff detail error:', error)
        return NextResponse.json(
            { message: 'Error fetching staff details' },
            { status: 500 }
        )
    }
}
