import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IUser extends Document {
    email: string
    password: string
    role: 'SUPER_ADMIN' | 'DISTRICT_INCHARGE'
    name: string
    contactNumber?: string
    district?: mongoose.Types.ObjectId
    createdBy?: mongoose.Types.ObjectId
    isBlocked: boolean
    createdAt: Date
    updatedAt: Date
}

const UserSchema: Schema = new Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['SUPER_ADMIN', 'DISTRICT_INCHARGE'],
            required: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        contactNumber: {
            type: String,
            trim: true,
        },
        district: {
            type: Schema.Types.ObjectId,
            ref: 'District',
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
        },
        isBlocked: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
)

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema)

export default User
