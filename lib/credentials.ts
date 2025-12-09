// Hardcoded user credentials (no database needed)
export const USERS = [
    {
        id: '1',
        email: 'superadmin@apvigilance.gov.in',
        password: 'SuperAdmin123!',
        name: 'Super Admin',
        role: 'SUPER_ADMIN',
        contactNumber: '+91 9876543210'
    },
    {
        id: '2',
        email: 'admin@apvigilance.gov.in',
        password: 'Admin123!',
        name: 'District Admin',
        role: 'DISTRICT_INCHARGE',
        district: 'Visakhapatnam',
        contactNumber: '+91 9876543211'
    }
]

export function findUserByEmail(email: string) {
    // Check hardcoded users first
    const hardcodedUser = USERS.find(user => user.email.toLowerCase() === email.toLowerCase())
    if (hardcodedUser) return hardcodedUser

    // Check localStorage for dynamically created users
    if (typeof window !== 'undefined') {
        const storedUsers = localStorage.getItem('dynamic_users')
        if (storedUsers) {
            const dynamicUsers = JSON.parse(storedUsers)
            return dynamicUsers.find((user: any) => user.email.toLowerCase() === email.toLowerCase())
        }
    }

    return null
}

export function getAllUsers() {
    const allUsers = [...USERS]

    if (typeof window !== 'undefined') {
        const storedUsers = localStorage.getItem('dynamic_users')
        if (storedUsers) {
            const dynamicUsers = JSON.parse(storedUsers)
            allUsers.push(...dynamicUsers)
        }
    }

    return allUsers
}

export function addUser(userData: any) {
    if (typeof window === 'undefined') return null

    const storedUsers = localStorage.getItem('dynamic_users')
    const dynamicUsers = storedUsers ? JSON.parse(storedUsers) : []

    const newUser = {
        id: Date.now().toString(),
        ...userData
    }

    dynamicUsers.push(newUser)
    localStorage.setItem('dynamic_users', JSON.stringify(dynamicUsers))

    return newUser
}

export function validateCredentials(email: string, password: string) {
    const user = findUserByEmail(email)
    if (!user) return null

    if (user.password === password) {
        // Return user data without password
        const { password: _, ...userData } = user
        return userData
    }

    return null
}
