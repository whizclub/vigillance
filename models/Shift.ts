import mongoose, { Schema, Document, Model } from 'mongoose'

export type ShiftType = 'MORNING' | 'NIGHT'

export interface IShift extends Document {
    staff: mongoose.Types.ObjectId
    shiftType: ShiftType
    date: Date
    startTime: Date
    endTime: Date
    district: mongoose.Types.ObjectId
    assignedBy: mongoose.Types.ObjectId
    createdAt: Date
    updatedAt: Date
}

const ShiftSchema: Schema = new Schema(
    {
        staff: {
            type: Schema.Types.ObjectId,
            ref: 'Staff',
            required: true,
        },
        shiftType: {
            type: String,
            enum: ['MORNING', 'NIGHT'],
            required: true,
        },
        date: {
            type: Date,
            required: true,
        },
        startTime: {
            type: Date,
            required: true,
        },
        endTime: {
            type: Date,
            required: true,
        },
        district: {
            type: Schema.Types.ObjectId,
            ref: 'District',
            required: true,
        },
        assignedBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
)

// Index for efficient querying
ShiftSchema.index({ staff: 1, date: 1 })
ShiftSchema.index({ district: 1, date: 1 })

const Shift: Model<IShift> =
    mongoose.models.Shift || mongoose.model<IShift>('Shift', ShiftSchema)

export default Shift
