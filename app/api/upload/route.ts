import { NextRequest, NextResponse } from 'next/server'
import { writeFile } from 'fs/promises'
import { join } from 'path'
import { mkdir } from 'fs/promises'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const file = formData.get('file') as File

        if (!file) {
            return NextResponse.json(
                { message: 'No file provided' },
                { status: 400 }
            )
        }

        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        // Create uploads directory if it doesn't exist
        const uploadsDir = join(process.cwd(), 'public', 'uploads')
        try {
            await mkdir(uploadsDir, { recursive: true })
        } catch (error) {
            // Directory already exists
        }

        // Generate unique filename
        const timestamp = Date.now()
        const filename = `${timestamp}-${file.name.replace(/\s/g, '-')}`
        const filepath = join(uploadsDir, filename)

        // Write file
        await writeFile(filepath, buffer)

        const publicPath = `/uploads/${filename}`

        return NextResponse.json({
            message: 'File uploaded successfully',
            path: publicPath
        })
    } catch (error) {
        console.error('Upload error:', error)
        return NextResponse.json(
            { message: 'Error uploading file' },
            { status: 500 }
        )
    }
}
