'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { LayoutDashboard, MapPin, Users, UserPlus, User, Clock, ClipboardCheck, Shield, LogOut } from 'lucide-react'

export default function Sidebar() {
    const pathname = usePathname()
    const router = useRouter()
    const { user, logout } = useAuth()

    const handleLogout = () => {
        logout()
        router.push('/login')
    }

    // Navigation items - Changed Manage Admins to Profile
    const navItems = [
        {
            icon: LayoutDashboard,
            label: 'Dashboard',
            href: '/dashboard',
            roles: ['SUPER_ADMIN', 'DISTRICT_INCHARGE']
        },
        {
            icon: MapPin,
            label: 'Districts',
            href: '/dashboard/districts',
            roles: ['SUPER_ADMIN', 'DISTRICT_INCHARGE']
        },
        {
            icon: UserPlus,
            label: 'District Incharge',
            href: '/dashboard/district-incharge',
            roles: ['SUPER_ADMIN'] // Only Super Admin can appoint incharges
        },
        {
            icon: User,
            label: 'Profile',
            href: '/dashboard/profile',
            roles: ['SUPER_ADMIN', 'DISTRICT_INCHARGE']
        },
        {
            icon: Users,
            label: 'Staff',
            href: '/dashboard/staff',
            roles: ['SUPER_ADMIN', 'DISTRICT_INCHARGE']
        },
        {
            icon: Clock,
            label: 'Shifts',
            href: '/dashboard/shifts',
            roles: ['SUPER_ADMIN', 'DISTRICT_INCHARGE']
        },
        {
            icon: ClipboardCheck,
            label: 'Attendance',
            href: '/dashboard/attendance',
            roles: ['SUPER_ADMIN', 'DISTRICT_INCHARGE']
        }
    ]

    // Filter items based on user role
    const visibleItems = navItems.filter(item =>
        user?.role && item.roles.includes(user.role)
    )

    return (
        <div style={{
            width: '250px',
            height: '100vh',
            background: 'white',
            borderRight: '1px solid #e5e7eb',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0,
            zIndex: 40
        }}>
            {/* Logo */}
            <div style={{
                padding: '1.5rem',
                borderBottom: '1px solid #e5e7eb'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                        borderRadius: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 16px rgba(59, 130, 246, 0.3)'
                    }}>
                        <Shield style={{ width: '24px', height: '24px', color: 'white' }} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1a1a1a' }}>
                            AP Vigilance
                        </h1>
                        <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                            {user?.role === 'SUPER_ADMIN' ? 'Super Admin' : 'District Admin'}
                        </p>
                    </div>
                </div>
            </div>

            {/* User Info */}
            <div style={{
                padding: '1rem 1.5rem',
                borderBottom: '1px solid #e5e7eb',
                background: '#f9fafb'
            }}>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a', marginBottom: '0.25rem' }}>
                    {user?.name}
                </p>
                <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                    {user?.email}
                </p>
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
                {visibleItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')

                    return (
                        <button
                            key={item.href}
                            onClick={() => router.push(item.href)}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem 1rem',
                                marginBottom: '0.5rem',
                                background: isActive
                                    ? 'linear-gradient(to right, #eff6ff, #f3f4f6)'
                                    : 'transparent',
                                border: 'none',
                                borderLeft: isActive
                                    ? '3px solid transparent'
                                    : '3px solid transparent',
                                borderImage: isActive
                                    ? 'linear-gradient(to bottom, #3b82f6, #8b5cf6) 1'
                                    : 'none',
                                borderRadius: '0.5rem',
                                cursor: 'pointer',
                                fontSize: '0.875rem',
                                fontWeight: isActive ? 600 : 500,
                                color: isActive ? '#1e40af' : '#6b7280',
                                textAlign: 'left',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.background = '#f9fafb'
                                    e.currentTarget.style.color = '#374151'
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.background = 'transparent'
                                    e.currentTarget.style.color = '#6b7280'
                                }
                            }}
                        >
                            <Icon style={{
                                width: '20px',
                                height: '20px',
                                color: isActive ? '#3b82f6' : 'currentColor'
                            }} />
                            {item.label}
                        </button>
                    )
                })}
            </nav>

            {/* Logout */}
            <div style={{
                padding: '1rem',
                borderTop: '1px solid #e5e7eb'
            }}>
                <button
                    onClick={handleLogout}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.75rem 1rem',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        color: '#dc2626',
                        textAlign: 'left',
                        transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#fef2f2'
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent'
                    }}
                >
                    <LogOut style={{ width: '20px', height: '20px' }} />
                    Logout
                </button>
            </div>
        </div>
    )
}
