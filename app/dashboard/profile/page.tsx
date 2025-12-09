'use client'

import { useAuth } from '@/lib/auth-context'
import { Shield, User, Mail, Phone, MapPin, Key } from 'lucide-react'

export default function ProfilePage() {
    const { user } = useAuth()

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ maxWidth: '48rem', margin: '0 auto' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>
                    My Profile
                </h1>
                <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
                    View your account information
                </p>

                <div style={{
                    background: 'white',
                    borderRadius: '1.5rem',
                    padding: '2.5rem',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                    border: '1px solid rgba(0, 0, 0, 0.05)'
                }}>
                    {/* Header with Role Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem', paddingBottom: '2rem', borderBottom: '1px solid #e5e7eb' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            background: user?.role === 'SUPER_ADMIN'
                                ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                                : 'linear-gradient(135deg, #10b981, #059669)',
                            borderRadius: '1.25rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: user?.role === 'SUPER_ADMIN'
                                ? '0 12px 24px rgba(59, 130, 246, 0.35)'
                                : '0 12px 24px rgba(16, 185, 129, 0.35)'
                        }}>
                            <Shield style={{ width: '40px', height: '40px', color: 'white' }} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>
                                {user?.name}
                            </h2>
                            <span style={{
                                display: 'inline-block',
                                padding: '0.375rem 1rem',
                                background: user?.role === 'SUPER_ADMIN' ? '#eff6ff' : '#d1fae5',
                                color: user?.role === 'SUPER_ADMIN' ? '#1e40af' : '#065f46',
                                borderRadius: '9999px',
                                fontSize: '0.875rem',
                                fontWeight: 600
                            }}>
                                {user?.role === 'SUPER_ADMIN' ? 'Super Admin' : 'District Admin'}
                            </span>
                        </div>
                    </div>

                    {/* Information Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '2rem'
                    }}>
                        {/* Email */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    background: '#eff6ff',
                                    borderRadius: '0.75rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Mail style={{ width: '20px', height: '20px', color: '#3b82f6' }} />
                                </div>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#6b7280' }}>Email Address</p>
                            </div>
                            <p style={{ fontSize: '1.125rem', color: '#1a1a1a', fontWeight: 500, paddingLeft: '3.25rem' }}>
                                {user?.email}
                            </p>
                        </div>

                        {/* Contact */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    background: '#f0fdf4',
                                    borderRadius: '0.75rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Phone style={{ width: '20px', height: '20px', color: '#10b981' }} />
                                </div>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#6b7280' }}>Contact Number</p>
                            </div>
                            <p style={{ fontSize: '1.125rem', color: '#1a1a1a', fontWeight: 500, paddingLeft: '3.25rem' }}>
                                {user?.contactNumber || 'Not provided'}
                            </p>
                        </div>

                        {/* Role */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    background: '#fef3c7',
                                    borderRadius: '0.75rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <User style={{ width: '20px', height: '20px', color: '#f59e0b' }} />
                                </div>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#6b7280' }}>Role</p>
                            </div>
                            <p style={{ fontSize: '1.125rem', color: '#1a1a1a', fontWeight: 500, paddingLeft: '3.25rem' }}>
                                {user?.role === 'SUPER_ADMIN' ? 'Super Administrator' : 'District Administrator'}
                            </p>
                        </div>

                        {/* District (if applicable) */}
                        {user?.district && (
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        background: '#fce7f3',
                                        borderRadius: '0.75rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <MapPin style={{ width: '20px', height: '20px', color: '#ec4899' }} />
                                    </div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#6b7280' }}>Assigned District</p>
                                </div>
                                <p style={{ fontSize: '1.125rem', color: '#1a1a1a', fontWeight: 500, paddingLeft: '3.25rem' }}>
                                    {user.district}
                                </p>
                            </div>
                        )}

                        {/* Account ID */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    background: '#f3f4f6',
                                    borderRadius: '0.75rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Key style={{ width: '20px', height: '20px', color: '#6b7280' }} />
                                </div>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#6b7280' }}>Account ID</p>
                            </div>
                            <p style={{ fontSize: '1.125rem', color: '#1a1a1a', fontWeight: 500, fontFamily: 'monospace', paddingLeft: '3.25rem' }}>
                                {user?.id}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Info Boxes */}
                <div style={{ marginTop: '1.5rem', display: 'grid', gap: '1rem' }}>
                    <div style={{
                        background: '#dbeafe',
                        border: '1px solid #bfdbfe',
                        borderRadius: '1rem',
                        padding: '1rem'
                    }}>
                        <p style={{ fontSize: '0.875rem', color: '#1e40af' }}>
                            <strong>ℹ️ Account Information:</strong> This information was set when your account was created by the Super Administrator.
                        </p>
                    </div>

                    {user?.role === 'DISTRICT_INCHARGE' && (
                        <div style={{
                            background: '#d1fae5',
                            border: '1px solid #a7f3d0',
                            borderRadius: '1rem',
                            padding: '1rem'
                        }}>
                            <p style={{ fontSize: '0.875rem', color: '#065f46' }}>
                                <strong>🔒 Password Management:</strong> To change your password, please contact the Super Administrator.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
