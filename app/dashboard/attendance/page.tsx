'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Loader2, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react'

export default function AttendancePage() {
    const { user } = useAuth()
    const [shifts, setShifts] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

    useEffect(() => {
        // Mock - no database
        setShifts([])
        setIsLoading(false)
    }, [selectedDate, user])

    if (isLoading) {
        return (
            <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Loader2 style={{ width: '32px', height: '32px', color: '#3b82f6' }} className="animate-spin" />
            </div>
        )
    }

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>
                    Attendance Tracking
                </h1>
                <p style={{ color: '#6b7280' }}>Monitor and mark staff attendance for shifts</p>
            </div>

            {/* Date Selector */}
            <div style={{
                marginBottom: '1.5rem',
                background: 'white',
                borderRadius: '1rem',
                padding: '1rem',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.05)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Calendar style={{ width: '20px', height: '20px', color: '#6b7280' }} />
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        style={{
                            padding: '0.5rem 1rem',
                            border: '1px solid #d1d5db',
                            borderRadius: '0.5rem',
                            outline: 'none'
                        }}
                    />
                    <span style={{ color: '#6b7280' }}>
                        Showing attendance for {new Date(selectedDate).toLocaleDateString('en-IN', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </span>
                </div>
            </div>

            {/* Stats */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '1.5rem'
            }}>
                <div style={{
                    background: 'white',
                    borderRadius: '1rem',
                    padding: '1.5rem',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                    border: '1px solid rgba(0, 0, 0, 0.05)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ padding: '0.75rem', background: '#dbeafe', borderRadius: '0.5rem' }}>
                            <Clock style={{ width: '24px', height: '24px', color: '#3b82f6' }} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#1a1a1a' }}>{shifts.length}</h3>
                            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Total Shifts</p>
                        </div>
                    </div>
                </div>

                <div style={{
                    background: 'white',
                    borderRadius: '1rem',
                    padding: '1.5rem',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                    border: '1px solid rgba(0, 0, 0, 0.05)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ padding: '0.75rem', background: '#d1fae5', borderRadius: '0.5rem' }}>
                            <CheckCircle style={{ width: '24px', height: '24px', color: '#10b981' }} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#1a1a1a' }}>0</h3>
                            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Present</p>
                        </div>
                    </div>
                </div>

                <div style={{
                    background: 'white',
                    borderRadius: '1rem',
                    padding: '1.5rem',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                    border: '1px solid rgba(0, 0, 0, 0.05)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ padding: '0.75rem', background: '#fee2e2', borderRadius: '0.5rem' }}>
                            <XCircle style={{ width: '24px', height: '24px', color: '#dc2626' }} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#1a1a1a' }}>0</h3>
                            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Absent</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Attendance Table */}
            <div style={{
                background: 'white',
                borderRadius: '1rem',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                overflow: 'hidden'
            }}>
                {shifts.length === 0 ? (
                    <div style={{ padding: '4rem 2rem', textAlign: 'center', color: '#9ca3af' }}>
                        <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>No shifts scheduled for this date</p>
                        <p style={{ fontSize: '0.875rem' }}>Shifts must be allocated before tracking attendance</p>
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ background: '#f9fafb' }}>
                            <tr>
                                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>Staff</th>
                                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>Designation</th>
                                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>Shift</th>
                                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>Time</th>
                                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>Status</th>
                                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shifts.map((shift) => (
                                <tr key={shift._id} style={{ borderTop: '1px solid #e5e7eb' }}>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', fontWeight: 500, color: '#1a1a1a' }}>
                                        {shift.staff.name}
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
                                        {shift.staff.designation}
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            background: shift.shiftType === 'MORNING' ? '#fef3c7' : '#e0e7ff',
                                            color: shift.shiftType === 'MORNING' ? '#92400e' : '#3730a3',
                                            borderRadius: '9999px',
                                            fontSize: '0.75rem',
                                            fontWeight: 500
                                        }}>
                                            {shift.shiftType}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
                                        8:00 AM - 8:00 PM
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem' }}>
                                        <span style={{ color: '#9ca3af' }}>Not marked</span>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem' }}>
                                        <button
                                            style={{
                                                padding: '0.5rem 1rem',
                                                background: '#dc2626',
                                                color: 'white',
                                                borderRadius: '0.5rem',
                                                border: 'none',
                                                cursor: 'pointer',
                                                fontSize: '0.875rem',
                                                fontWeight: 500,
                                                transition: 'all 0.3s'
                                            }}
                                        >
                                            Mark Absent
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}
