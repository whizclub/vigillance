import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Staff from '@/models/Staff'
import District from '@/models/District'
import Shift from '@/models/Shift'
import Attendance from '@/models/Attendance'

export async function GET(request: NextRequest) {
    try {
        await dbConnect()

        const today = new Date()
        today.setHours(0, 0, 0, 0)

        const [totalStaff, totalDistricts, totalShifts, presentToday] = await Promise.all([
            Staff.countDocuments(),
            District.countDocuments(),
            Shift.countDocuments({
                date: { $gte: today }
            }),
            Attendance.countDocuments({
                date: { $gte: today },
                status: 'PRESENT'
            })
        ])

        return NextResponse.json({
            totalStaff,
            totalDistricts,
            totalShifts,
            presentToday
        })
    } catch (error) {
        console.error('Stats error:', error)
        return NextResponse.json(
            { message: 'Error fetching stats' },
            { status: 500 }
        )
    }
}
