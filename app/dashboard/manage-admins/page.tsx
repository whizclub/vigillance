'use client'

import { useState, useEffect } from 'react'
import { Shield, Key } from 'lucide-react'
import { getAllUsers } from '@/lib/credentials'

export default function ManageAdminsPage() {
    const [admins, setAdmins] = useState<any[]>([])

    useEffect(() => {
        loadAdmins()
    }, [])

    const loadAdmins = () => {
        const allUsers = getAllUsers()
        setAdmins(allUsers)
    }

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>
                    Manage Admins
                </h1>
                <p style={{ color: '#6b7280' }}>
                    View all admin accounts (hardcoded + created)
                </p>
            </div>

            {/* Admins Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.5rem'
            }}>
                {admins.map((admin) => (
                    <div
                        key={admin.id}
                        style={{
                            background: 'white',
                            borderRadius: '1rem',
                            padding: '1.5rem',
                            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                            border: '1px solid rgba(0, 0, 0, 0.05)',
                            transition: 'all 0.3s'
                        }}
                    >
                        {/* Header */}
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                background: admin.role === 'SUPER_ADMIN'
                                    ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                                    : 'linear-gradient(135deg, #10b981, #059669)',
                                borderRadius: '0.75rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: admin.role === 'SUPER_ADMIN'
                                    ? '0 8px 16px rgba(59, 130, 246, 0.3)'
                                    : '0 8px 16px rgba(16, 185, 129, 0.3)'
                            }}>
                                <Shield style={{ width: '24px', height: '24px', color: 'white' }} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.25rem' }}>
                                    {admin.name}
                                </h3>
                                <span style={{
                                    display: 'inline-block',
                                    padding: '0.25rem 0.75rem',
                                    background: admin.role === 'SUPER_ADMIN' ? '#eff6ff' : '#d1fae5',
                                    color: admin.role === 'SUPER_ADMIN' ? '#1e40af' : '#065f46',
                                    borderRadius: '9999px',
                                    fontSize: '0.75rem',
                                    fontWeight: 600
                                }}>
                                    {admin.role === 'SUPER_ADMIN' ? 'Super Admin' : 'District Admin'}
                                </span>
                            </div>
                        </div>

                        {/* Details */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                            <div>
                                <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.25rem' }}>Email</p>
                                <p style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 500 }}>{admin.email}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.25rem' }}>Contact</p>
                                <p style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 500 }}>{admin.contactNumber || 'N/A'}</p>
                            </div>
                            {admin.district && (
                                <div>
                                    <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.25rem' }}>District</p>
                                    <p style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 500 }}>{admin.district}</p>
                                </div>
                            )}
                            <div>
                                <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.25rem' }}>Password</p>
                                <p style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 600, fontFamily: 'monospace' }}>
                                    {admin.password}
                                </p>
                            </div>
                        </div>

                        {/* Source Badge */}
                        <div style={{ paddingTop: '0.75rem', borderTop: '1px solid #e5e7eb' }}>
                            <span style={{
                                fontSize: '0.75rem',
                                color: '#6b7280',
                                background: '#f3f4f6',
                                padding: '0.25rem 0.5rem',
                                borderRadius: '0.25rem'
                            }}>
                                {admin.id === '1' || admin.id === '2' ? '📌 Hardcoded' : '✨ Created'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Info Box */}
            <div style={{
                marginTop: '2rem',
                background: '#dbeafe',
                border: '1px solid #bfdbfe',
                borderRadius: '1rem',
                padding: '1rem'
            }}>
                <p style={{ fontSize: '0.875rem', color: '#1e40af' }}>
                    <strong>💡 Tip:</strong> Create new District Admins from the "District Incharge" page by selecting a district.
                    Created admins are stored in localStorage and work immediately for login.
                </p>
            </div>
        </div>
    )
}
