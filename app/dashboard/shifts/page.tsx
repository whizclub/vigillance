'use client'

import { useState, useEffect } from 'react'
import { Calendar, Sun, Moon, Users, AlertCircle, UserCircle } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'

interface Staff {
    id: string
    name: string
    designation: string
    district: string
    cluster: string
    photo?: string
}

interface ShiftAllocation {
    id: string
    staffId: string
    staffName: string
    date: string
    shiftType: 'morning' | 'night'
    district: string
    cluster: string
}

export default function ShiftsPage() {
    const { user } = useAuth()
    const [staff, setStaff] = useState<Staff[]>([])
    const [shifts, setShifts] = useState<ShiftAllocation[]>([])
    const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null)
    const [showAllocationModal, setShowAllocationModal] = useState(false)
    const [selectedDistrict, setSelectedDistrict] = useState('')
    const [selectedCluster, setSelectedCluster] = useState('')
    const [districts, setDistricts] = useState<any[]>([])
    const [allocationForm, setAllocationForm] = useState({
        shiftType: 'morning' as 'morning' | 'night',
        date: new Date().toISOString().split('T')[0]
    })

    useEffect(() => {
        loadData()
    }, [])

    const loadData = () => {
        if (typeof window !== 'undefined') {
            // Load districts
            const storedDistricts = localStorage.getItem('districts')
            if (storedDistricts) {
                setDistricts(JSON.parse(storedDistricts))
            }

            // Load staff (mock data for now)
            const mockStaff: Staff[] = [
                {
                    id: '1',
                    name: 'Rajesh Kumar',
                    designation: 'Senior Inspector',
                    district: 'Visakhapatnam',
                    cluster: 'North Zone'
                },
                {
                    id: '2',
                    name: 'Priya Sharma',
                    designation: 'Field Officer',
                    district: 'Visakhapatnam',
                    cluster: 'North Zone'
                },
                {
                    id: '3',
                    name: 'Amit Patel',
                    designation: 'Inspector',
                    district: 'Visakhapatnam',
                    cluster: 'South Zone'
                }
            ]
            setStaff(mockStaff)

            // Load shifts
            const storedShifts = localStorage.getItem('shifts')
            if (storedShifts) {
                setShifts(JSON.parse(storedShifts))
            }
        }
    }

    const handleStaffClick = (staffMember: Staff) => {
        setSelectedStaff(staffMember)
        setShowAllocationModal(true)
    }

    const handleAllocateShift = () => {
        if (!selectedStaff) return

        const newShift: ShiftAllocation = {
            id: Date.now().toString(),
            staffId: selectedStaff.id,
            staffName: selectedStaff.name,
            date: allocationForm.date,
            shiftType: allocationForm.shiftType,
            district: selectedStaff.district,
            cluster: selectedStaff.cluster
        }

        const updatedShifts = [...shifts, newShift]
        setShifts(updatedShifts)

        if (typeof window !== 'undefined') {
            localStorage.setItem('shifts', JSON.stringify(updatedShifts))
        }

        setShowAllocationModal(false)
        setSelectedStaff(null)
        setAllocationForm({
            shiftType: 'morning',
            date: new Date().toISOString().split('T')[0]
        })

        alert(`✅ Shift allocated successfully!\n\n${selectedStaff.name} - ${allocationForm.shiftType === 'morning' ? 'Morning' : 'Night'} Shift\nDate: ${allocationForm.date}`)
    }

    // Filter staff based on selected district and cluster
    const filteredStaff = staff.filter(s => {
        if (selectedDistrict && s.district !== selectedDistrict) return false
        if (selectedCluster && s.cluster !== selectedCluster) return false
        return true
    })

    const getStaffShifts = (staffId: string) => {
        return shifts.filter(s => s.staffId === staffId)
    }

    const selectedDistrictData = districts.find(d => d.name === selectedDistrict)

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>
                    Shift Allocation
                </h1>
                <p style={{ color: '#6b7280' }}>
                    Click on a staff member to allocate their shift
                </p>
            </div>

            {/* Filters */}
            <div style={{
                background: 'white',
                borderRadius: '1rem',
                padding: '1.5rem',
                marginBottom: '2rem',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                border: '1px solid #e5e7eb'
            }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                            Filter by District
                        </label>
                        <select
                            value={selectedDistrict}
                            onChange={(e) => {
                                setSelectedDistrict(e.target.value)
                                setSelectedCluster('')
                            }}
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.5rem',
                                outline: 'none',
                                fontSize: '1rem',
                                background: 'white'
                            }}
                        >
                            <option value="">All Districts</option>
                            {districts.map((district) => (
                                <option key={district._id} value={district.name}>
                                    {district.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                            Filter by Cluster
                        </label>
                        <select
                            value={selectedCluster}
                            onChange={(e) => setSelectedCluster(e.target.value)}
                            disabled={!selectedDistrict}
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.5rem',
                                outline: 'none',
                                fontSize: '1rem',
                                background: selectedDistrict ? 'white' : '#f3f4f6',
                                cursor: selectedDistrict ? 'pointer' : 'not-allowed'
                            }}
                        >
                            <option value="">All Clusters</option>
                            {selectedDistrictData?.clusters.map((cluster: any) => (
                                <option key={cluster.id} value={cluster.name}>
                                    {cluster.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Staff Cards Grid */}
            {filteredStaff.length > 0 ? (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {filteredStaff.map((staffMember) => {
                        const staffShifts = getStaffShifts(staffMember.id)
                        return (
                            <div
                                key={staffMember.id}
                                onClick={() => handleStaffClick(staffMember)}
                                style={{
                                    background: 'white',
                                    borderRadius: '1rem',
                                    padding: '1.5rem',
                                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                                    border: '2px solid #e5e7eb',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = '#3b82f6'
                                    e.currentTarget.style.boxShadow = '0 12px 24px rgba(59, 130, 246, 0.2)'
                                    e.currentTarget.style.transform = 'translateY(-4px)'
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = '#e5e7eb'
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)'
                                    e.currentTarget.style.transform = 'translateY(0)'
                                }}
                            >
                                {/* Staff Avatar */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div style={{
                                        width: '64px',
                                        height: '64px',
                                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                                    }}>
                                        <UserCircle style={{ width: '40px', height: '40px', color: 'white' }} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.25rem' }}>
                                            {staffMember.name}
                                        </h3>
                                        <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                                            {staffMember.designation}
                                        </p>
                                    </div>
                                </div>

                                {/* Location Info */}
                                <div style={{ marginBottom: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>📍 District:</span>
                                        <span style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 500 }}>
                                            {staffMember.district}
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>🏢 Cluster:</span>
                                        <span style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 500 }}>
                                            {staffMember.cluster}
                                        </span>
                                    </div>
                                </div>

                                {/* Shift Count */}
                                <div style={{
                                    background: '#f0fdf4',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    border: '1px solid #bbf7d0'
                                }}>
                                    <p style={{ fontSize: '0.875rem', color: '#15803d', textAlign: 'center', fontWeight: 600 }}>
                                        {staffShifts.length} Shifts Allocated
                                    </p>
                                </div>

                                {/* Click to Allocate */}
                                <div style={{
                                    marginTop: '1rem',
                                    padding: '0.5rem',
                                    background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                                    borderRadius: '0.5rem',
                                    textAlign: 'center',
                                    color: 'white',
                                    fontSize: '0.875rem',
                                    fontWeight: 600
                                }}>
                                    👆 Click to Allocate Shift
                                </div>
                            </div>
                        )
                    })}
                </div>
            ) : (
                <div style={{
                    background: '#fef3c7',
                    border: '2px solid #fbbf24',
                    borderRadius: '1rem',
                    padding: '2rem',
                    textAlign: 'center'
                }}>
                    <AlertCircle style={{ width: '48px', height: '48px', color: '#d97706', margin: '0 auto 1rem' }} />
                    <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#92400e', marginBottom: '0.5rem' }}>
                        No Staff Members Found
                    </p>
                    <p style={{ color: '#78350f', fontSize: '0.875rem' }}>
                        {staff.length === 0
                            ? 'No staff members have been added yet. Please add staff from the Staff page.'
                            : 'No staff members match the selected filters. Try adjusting your filters.'}
                    </p>
                </div>
            )}

            {/* Shift Allocation Modal */}
            {showAllocationModal && selectedStaff && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    padding: '1rem'
                }}>
                    <div style={{
                        background: 'white',
                        borderRadius: '1.5rem',
                        padding: '2rem',
                        maxWidth: '28rem',
                        width: '100%'
                    }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', color: '#1a1a1a' }}>
                            Allocate Shift
                        </h2>

                        {/* Staff Info */}
                        <div style={{
                            background: '#f9fafb',
                            padding: '1rem',
                            borderRadius: '0.75rem',
                            marginBottom: '1.5rem',
                            border: '1px solid #e5e7eb'
                        }}>
                            <p style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.25rem' }}>
                                {selectedStaff.name}
                            </p>
                            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                                {selectedStaff.designation} • {selectedStaff.cluster}
                            </p>
                        </div>

                        {/* Shift Type Selection */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#374151', marginBottom: '0.75rem' }}>
                                Select Shift Type
                            </label>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                <button
                                    type="button"
                                    onClick={() => setAllocationForm({ ...allocationForm, shiftType: 'morning' })}
                                    style={{
                                        padding: '1rem',
                                        borderRadius: '0.75rem',
                                        border: allocationForm.shiftType === 'morning' ? '2px solid #3b82f6' : '2px solid #e5e7eb',
                                        background: allocationForm.shiftType === 'morning' ? '#eff6ff' : 'white',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s'
                                    }}
                                >
                                    <Sun style={{
                                        width: '32px',
                                        height: '32px',
                                        color: allocationForm.shiftType === 'morning' ? '#3b82f6' : '#9ca3af',
                                        margin: '0 auto 0.5rem'
                                    }} />
                                    <p style={{
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        color: allocationForm.shiftType === 'morning' ? '#1e40af' : '#6b7280',
                                        textAlign: 'center'
                                    }}>
                                        Morning Shift
                                    </p>
                                    <p style={{
                                        fontSize: '0.75rem',
                                        color: allocationForm.shiftType === 'morning' ? '#3b82f6' : '#9ca3af',
                                        textAlign: 'center',
                                        marginTop: '0.25rem'
                                    }}>
                                        6 AM - 2 PM
                                    </p>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setAllocationForm({ ...allocationForm, shiftType: 'night' })}
                                    style={{
                                        padding: '1rem',
                                        borderRadius: '0.75rem',
                                        border: allocationForm.shiftType === 'night' ? '2px solid #8b5cf6' : '2px solid #e5e7eb',
                                        background: allocationForm.shiftType === 'night' ? '#f5f3ff' : 'white',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s'
                                    }}
                                >
                                    <Moon style={{
                                        width: '32px',
                                        height: '32px',
                                        color: allocationForm.shiftType === 'night' ? '#8b5cf6' : '#9ca3af',
                                        margin: '0 auto 0.5rem'
                                    }} />
                                    <p style={{
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        color: allocationForm.shiftType === 'night' ? '#6b21a8' : '#6b7280',
                                        textAlign: 'center'
                                    }}>
                                        Night Shift
                                    </p>
                                    <p style={{
                                        fontSize: '0.75rem',
                                        color: allocationForm.shiftType === 'night' ? '#8b5cf6' : '#9ca3af',
                                        textAlign: 'center',
                                        marginTop: '0.25rem'
                                    }}>
                                        2 PM - 10 PM
                                    </p>
                                </button>
                            </div>
                        </div>

                        {/* Date Selection */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#374151', marginBottom: '0.5rem' }}>
                                Select Date
                            </label>
                            <input
                                type="date"
                                value={allocationForm.date}
                                onChange={(e) => setAllocationForm({ ...allocationForm, date: e.target.value })}
                                min={new Date().toISOString().split('T')[0]}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '0.5rem',
                                    outline: 'none',
                                    fontSize: '1rem'
                                }}
                            />
                        </div>

                        {/* Action Buttons */}
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <button
                                onClick={handleAllocateShift}
                                style={{
                                    flex: 1,
                                    background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                                    color: 'white',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    fontWeight: 600,
                                    border: 'none',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                                }}
                            >
                                Allocate Shift
                            </button>
                            <button
                                onClick={() => {
                                    setShowAllocationModal(false)
                                    setSelectedStaff(null)
                                }}
                                style={{
                                    flex: 1,
                                    background: '#e5e7eb',
                                    color: '#374151',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    fontWeight: 600,
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
