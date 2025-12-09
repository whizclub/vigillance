import mongoose, { Schema, Document, Model } from 'mongoose'

interface ICluster {
    id: string
    name: string
}

export interface IDistrict extends Document {
    name: string
    code: string
    clusters: ICluster[]
    createdAt: Date
    updatedAt: Date
}

const ClusterSchema: Schema = new Schema({
    id: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
}, { _id: false })

const DistrictSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        code: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            trim: true,
        },
        clusters: [ClusterSchema],
    },
    {
        timestamps: true,
    }
)

const District: Model<IDistrict> =
    mongoose.models.District || mongoose.model<IDistrict>('District', DistrictSchema)

export default District
