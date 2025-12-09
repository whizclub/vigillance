import bcrypt from 'bcryptjs'

export async function hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword)
}

export function generatePassword(length: number = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let password = ''
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
}

export function generateUsername(name: string, district?: string): string {
    const cleanName = name.toLowerCase().replace(/\s+/g, '_')
    const districtCode = district ? district.toLowerCase().substring(0, 3) : ''
    const randomNum = Math.floor(Math.random() * 1000)
    return `${cleanName}_${districtCode}${randomNum}`
}
