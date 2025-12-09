import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IStaff extends Document {
    name: string
    photo: string
    designation: string
    description: string
    district: mongoose.Types.ObjectId
    cluster?: string
    createdBy: mongoose.Types.ObjectId
    createdAt: Date
    updatedAt: Date
}

const StaffSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        photo: {
            type: String,
            required: true,
        },
        designation: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
        },
        district: {
            type: Schema.Types.ObjectId,
            ref: 'District',
            required: true,
        },
        cluster: {
            type: String,
            trim: true,
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
)

const Staff: Model<IStaff> =
    mongoose.models.Staff || mongoose.model<IStaff>('Staff', StaffSchema)

export default Staff
