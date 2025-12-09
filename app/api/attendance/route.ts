import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Attendance from '@/models/Attendance'
import { canMarkAbsent } from '@/lib/attendance'

// GET attendance records
export async function GET(request: NextRequest) {
    try {
        await dbConnect()

        const { searchParams } = new URL(request.url)
        const staffId = searchParams.get('staffId')
        const date = searchParams.get('date')

        const query: any = {}
        if (staffId) query.staff = staffId
        if (date) {
            const startDate = new Date(date)
            startDate.setHours(0, 0, 0, 0)
            const endDate = new Date(date)
            endDate.setHours(23, 59, 59, 999)
            query.date = { $gte: startDate, $lte: endDate }
        }

        const attendance = await Attendance.find(query)
            .populate('staff')
            .populate('shift')
            .populate('markedBy', 'name email')
            .sort({ date: -1 })

        return NextResponse.json({ attendance })
    } catch (error) {
        console.error('Attendance GET error:', error)
        return NextResponse.json(
            { message: 'Error fetching attendance' },
            { status: 500 }
        )
    }
}

// Mark attendance as ABSENT
export async function POST(request: NextRequest) {
    try {
        await dbConnect()
        const body = await request.json()

        const { shiftId, staffId, markedById } = body

        if (!shiftId || !staffId || !markedById) {
            return NextResponse.json(
                { message: 'Shift ID, Staff ID, and Marked By ID are required' },
                { status: 400 }
            )
        }

        // Check if it's still possible to mark as absent
        const canMark = await canMarkAbsent(shiftId)
        if (!canMark) {
            return NextResponse.json(
                { message: 'Cannot mark absent after shift end time' },
                { status: 400 }
            )
        }

        // Check if attendance already exists
        const existingAttendance = await Attendance.findOne({
            shift: shiftId,
            staff: staffId
        })

        if (existingAttendance) {
            // Update existing
            existingAttendance.status = 'ABSENT'
            existingAttendance.markedBy = markedById
            existingAttendance.markedAt = new Date()
            existingAttendance.autoMarked = false
            await existingAttendance.save()

            return NextResponse.json({
                message: 'Attendance marked as absent',
                attendance: existingAttendance
            })
        } else {
            // Create new
            const attendance = await Attendance.create({
                staff: staffId,
                shift: shiftId,
                date: new Date(),
                status: 'ABSENT',
                markedBy: markedById,
                markedAt: new Date(),
                autoMarked: false
            })

            return NextResponse.json({
                message: 'Attendance marked as absent',
                attendance
            }, { status: 201 })
        }
    } catch (error) {
        console.error('Attendance POST error:', error)
        return NextResponse.json(
            { message: 'Error marking attendance' },
            { status: 500 }
        )
    }
}
