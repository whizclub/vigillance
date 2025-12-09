'use client'

import { useAuth } from '@/lib/auth-context'
import { Users, MapPin, Clock, CheckSquare } from 'lucide-react'
import { useEffect, useState } from 'react'

interface Stats {
    totalStaff: number
    totalDistricts: number
    totalShifts: number
    presentToday: number
}

export default function DashboardPage() {
    const { user } = useAuth()
    const [stats, setStats] = useState<Stats>({
        totalStaff: 0,
        totalDistricts: 0,
        totalShifts: 0,
        presentToday: 0
    })

    useEffect(() => {
        // Mock stats for now since we removed database
        setStats({
            totalStaff: 0,
            totalDistricts: 0,
            totalShifts: 0,
            presentToday: 0
        })
    }, [])

    const isSuperAdmin = user?.role === 'SUPER_ADMIN'

    const statCards = [
        {
            label: 'Total Staff',
            value: stats.totalStaff,
            icon: Users,
            gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)',
            color: '#3b82f6',
            show: true
        },
        {
            label: 'Districts',
            value: stats.totalDistricts,
            icon: MapPin,
            gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
            color: '#8b5cf6',
            show: isSuperAdmin
        },
        {
            label: 'Active Shifts',
            value: stats.totalShifts,
            icon: Clock,
            gradient: 'linear-gradient(135deg, #10b981, #059669)',
            color: '#10b981',
            show: true
        },
        {
            label: 'Present Today',
            value: stats.presentToday,
            icon: CheckSquare,
            gradient: 'linear-gradient(135deg, #f97316, #ea580c)',
            color: '#f97316',
            show: true
        }
    ].filter(card => card.show)

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>
                    Welcome back, {user?.name}
                </h1>
                <p style={{ color: '#6b7280' }}>
                    {isSuperAdmin
                        ? 'Manage districts, staff, and vigilance operations across Andhra Pradesh'
                        : `Managing vigilance operations for ${user?.district || 'your district'}`
                    }
                </p>
            </div>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {statCards.map((card, index) => {
                    const Icon = card.icon
                    return (
                        <div
                            key={index}
                            style={{
                                background: 'white',
                                borderRadius: '1rem',
                                padding: '1.5rem',
                                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                                border: '1px solid rgba(0, 0, 0, 0.05)',
                                transition: 'all 0.3s ease',
                                cursor: 'default'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)'
                                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.12)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)'
                                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.08)'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    background: card.gradient,
                                    boxShadow: `0 8px 16px ${card.color}33`
                                }}>
                                    <Icon style={{ width: '24px', height: '24px', color: 'white' }} />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.25rem' }}>
                                {card.value}
                            </h3>
                            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>{card.label}</p>
                        </div>
                    )
                })}
            </div>

            {/* Quick Actions */}
            <div style={{
                background: 'white',
                borderRadius: '1rem',
                padding: '1.5rem',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.05)'
            }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '1rem' }}>Quick Actions</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1rem'
                }}>
                    <a
                        href="/dashboard/staff/add"
                        style={{
                            padding: '1rem',
                            border: '2px solid #e5e7eb',
                            borderRadius: '0.5rem',
                            transition: 'all 0.3s',
                            textAlign: 'center',
                            textDecoration: 'none',
                            background: 'white'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = '#3b82f6'
                            e.currentTarget.style.background = '#eff6ff'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = '#e5e7eb'
                            e.currentTarget.style.background = 'white'
                        }}
                    >
                        <Users style={{ width: '32px', height: '32px', margin: '0 auto 0.5rem', color: '#6b7280' }} />
                        <p style={{ fontWeight: 600, color: '#1a1a1a' }}>Add Staff</p>
                    </a>
                    <a
                        href="/dashboard/shifts"
                        style={{
                            padding: '1rem',
                            border: '2px solid #e5e7eb',
                            borderRadius: '0.5rem',
                            transition: 'all 0.3s',
                            textAlign: 'center',
                            textDecoration: 'none',
                            background: 'white'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = '#8b5cf6'
                            e.currentTarget.style.background = '#f3e8ff'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = '#e5e7eb'
                            e.currentTarget.style.background = 'white'
                        }}
                    >
                        <Clock style={{ width: '32px', height: '32px', margin: '0 auto 0.5rem', color: '#6b7280' }} />
                        <p style={{ fontWeight: 600, color: '#1a1a1a' }}>Allocate Shift</p>
                    </a>
                    <a
                        href="/dashboard/attendance"
                        style={{
                            padding: '1rem',
                            border: '2px solid #e5e7eb',
                            borderRadius: '0.5rem',
                            transition: 'all 0.3s',
                            textAlign: 'center',
                            textDecoration: 'none',
                            background: 'white'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = '#10b981'
                            e.currentTarget.style.background = '#d1fae5'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = '#e5e7eb'
                            e.currentTarget.style.background = 'white'
                        }}
                    >
                        <CheckSquare style={{ width: '32px', height: '32px', margin: '0 auto 0.5rem', color: '#6b7280' }} />
                        <p style={{ fontWeight: 600, color: '#1a1a1a' }}>Mark Attendance</p>
                    </a>
                </div>
            </div>
        </div>
    )
}
