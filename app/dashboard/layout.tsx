'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AuthProvider, useAuth } from '@/lib/auth-context'
import Sidebar from '@/components/sidebar'
import { Loader2 } from 'lucide-react'

function DashboardContent({ children }: { children: React.ReactNode }) {
    const { user, isLoading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login')
        }
    }, [user, isLoading, router])

    if (isLoading) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f9fafb'
            }}>
                <Loader2 style={{ width: '32px', height: '32px', color: '#3b82f6' }} className="animate-spin" />
            </div>
        )
    }

    if (!user) {
        return null
    }

    return (
        <div style={{ display: 'flex', height: '100vh', background: '#f9fafb' }}>
            <Sidebar />
            <main style={{ marginLeft: '250px', flex: 1, overflowY: 'auto', width: 'calc(100% - 250px)' }}>
                {children}
            </main>
        </div>
    )
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <AuthProvider>
            <DashboardContent>{children}</DashboardContent>
        </AuthProvider>
    )
}
