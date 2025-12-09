import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import District from '@/models/District'

// GET all districts
export async function GET(request: NextRequest) {
    try {
        await dbConnect()
        const districts = await District.find().sort({ name: 1 })
        return NextResponse.json({ districts })
    } catch (error) {
        console.error('Districts GET error:', error)
        return NextResponse.json(
            { message: 'Error fetching districts' },
            { status: 500 }
        )
    }
}

// CREATE new district
export async function POST(request: NextRequest) {
    try {
        await dbConnect()
        const body = await request.json()

        const { name, code, clusters } = body

        if (!name || !code) {
            return NextResponse.json(
                { message: 'Name and code are required' },
                { status: 400 }
            )
        }

        const district = await District.create({
            name,
            code: code.toUpperCase(),
            clusters: clusters || []
        })

        return NextResponse.json({
            message: 'District created successfully',
            district
        }, { status: 201 })
    } catch (error: any) {
        console.error('District POST error:', error)
        if (error.code === 11000) {
            return NextResponse.json(
                { message: 'District with this name or code already exists' },
                { status: 409 }
            )
        }
        return NextResponse.json(
            { message: 'Error creating district' },
            { status: 500 }
        )
    }
}

// UPDATE district
export async function PUT(request: NextRequest) {
    try {
        await dbConnect()
        const body = await request.json()

        const { id, name, code, clusters } = body

        if (!id) {
            return NextResponse.json(
                { message: 'District ID is required' },
                { status: 400 }
            )
        }

        const district = await District.findByIdAndUpdate(
            id,
            { name, code: code?.toUpperCase(), clusters },
            { new: true, runValidators: true }
        )

        if (!district) {
            return NextResponse.json(
                { message: 'District not found' },
                { status: 404 }
            )
        }

        return NextResponse.json({
            message: 'District updated successfully',
            district
        })
    } catch (error) {
        console.error('District PUT error:', error)
        return NextResponse.json(
            { message: 'Error updating district' },
            { status: 500 }
        )
    }
}

// DELETE district
export async function DELETE(request: NextRequest) {
    try {
        await dbConnect()
        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json(
                { message: 'District ID is required' },
                { status: 400 }
            )
        }

        const district = await District.findByIdAndDelete(id)

        if (!district) {
            return NextResponse.json(
                { message: 'District not found' },
                { status: 404 }
            )
        }

        return NextResponse.json({
            message: 'District deleted successfully'
        })
    } catch (error) {
        console.error('District DELETE error:', error)
        return NextResponse.json(
            { message: 'Error deleting district' },
            { status: 500 }
        )
    }
}
