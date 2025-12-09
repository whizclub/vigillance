import Attendance from '@/models/Attendance'
import Shift from '@/models/Shift'
import dbConnect from './mongodb'

/**
 * Auto-mark attendance as PRESENT for shifts that have ended
 * and don't have attendance records yet
 */
export async function autoMarkAttendance() {
    await dbConnect()

    const now = new Date()

    // Find all shifts that have ended
    const endedShifts = await Shift.find({
        endTime: { $lt: now }
    })

    for (const shift of endedShifts) {
        // Check if attendance already exists
        const existingAttendance = await Attendance.findOne({
            shift: shift._id,
            staff: shift.staff
        })

        if (!existingAttendance) {
            // Auto-mark as PRESENT
            await Attendance.create({
                staff: shift.staff,
                shift: shift._id,
                date: shift.date,
                status: 'PRESENT',
                autoMarked: true,
            })
        }
    }
}

/**
 * Check if it's still possible to mark a shift as absent
 */
export async function canMarkAbsent(shiftId: string): Promise<boolean> {
    await dbConnect()

    const shift = await Shift.findById(shiftId)
    if (!shift) return false

    const now = new Date()
    return now < shift.endTime
}
