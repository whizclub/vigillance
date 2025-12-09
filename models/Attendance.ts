import mongoose, { Schema, Document, Model } from 'mongoose'

export type AttendanceStatus = 'PRESENT' | 'ABSENT'

export interface IAttendance extends Document {
    staff: mongoose.Types.ObjectId
    shift: mongoose.Types.ObjectId
    date: Date
    status: AttendanceStatus
    markedBy?: mongoose.Types.ObjectId
    markedAt?: Date
    autoMarked: boolean
    createdAt: Date
    updatedAt: Date
}

const AttendanceSchema: Schema = new Schema(
    {
        staff: {
            type: Schema.Types.ObjectId,
            ref: 'Staff',
            required: true,
        },
        shift: {
            type: Schema.Types.ObjectId,
            ref: 'Shift',
            required: true,
        },
        date: {
            type: Date,
            required: true,
        },
        status: {
            type: String,
            enum: ['PRESENT', 'ABSENT'],
            required: true,
            default: 'PRESENT',
        },
        markedBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
        },
        markedAt: {
            type: Date,
        },
        autoMarked: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
)

// Index for efficient querying
AttendanceSchema.index({ staff: 1, date: 1 })
AttendanceSchema.index({ shift: 1 })

const Attendance: Model<IAttendance> =
    mongoose.models.Attendance || mongoose.model<IAttendance>('Attendance', AttendanceSchema)

export default Attendance
