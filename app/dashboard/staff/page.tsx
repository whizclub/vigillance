'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Plus, Loader2, Search, Edit, Trash2, Eye } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

interface Staff {
    _id: string
    name: string
    photo: string
    designation: string
    description: string
    district: any
    cluster?: string
    createdAt: string
}

export default function StaffPage() {
    const { user } = useAuth()
    const [staff, setStaff] = useState<Staff[]>([])
    const [filteredStaff, setFilteredStaff] = useState<Staff[]>([])
    const [searchTerm, setSearchTerm] = useState('')
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Mock - no database
        setStaff([])
        setFilteredStaff([])
        setIsLoading(false)
    }, [user])

    useEffect(() => {
        if (searchTerm) {
            setFilteredStaff(
                staff.filter(s =>
                    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    s.designation.toLowerCase().includes(searchTerm.toLowerCase())
                )
            )
        } else {
            setFilteredStaff(staff)
        }
    }, [searchTerm, staff])

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this staff member?')) return
        setStaff(staff.filter(s => s._id !== id))
    }

    if (isLoading) {
        return (
            <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Loader2 style={{ width: '32px', height: '32px', color: '#3b82f6' }} className="animate-spin" />
            </div>
        )
    }

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>Staff Management</h1>
                    <p style={{ color: '#6b7280' }}>Manage vigilance team staff profiles</p>
                </div>
                <Link
                    href="/dashboard/staff/add"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '0.5rem',
                        textDecoration: 'none',
                        fontWeight: 600,
                        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
                        transition: 'all 0.3s'
                    }}
                >
                    <Plus style={{ width: '20px', height: '20px' }} />
                    Add Staff
                </Link>
            </div>

            {/* Search */}
            <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ position: 'relative', maxWidth: '28rem' }}>
                    <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '20px', height: '20px', color: '#9ca3af' }} />
                    <input
                        type="text"
                        placeholder="Search staff by name or designation..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%',
                            paddingLeft: '2.5rem',
                            paddingRight: '1rem',
                            paddingTop: '0.75rem',
                            paddingBottom: '0.75rem',
                            border: '1px solid #d1d5db',
                            borderRadius: '0.5rem',
                            outline: 'none',
                            fontSize: '1rem'
                        }}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#3b82f6'
                            e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)'
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = '#d1d5db'
                            e.target.style.boxShadow = 'none'
                        }}
                    />
                </div>
            </div>

            {/* Staff Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem'
            }}>
                {filteredStaff.map((member) => (
                    <div
                        key={member._id}
                        style={{
                            background: 'white',
                            borderRadius: '1rem',
                            padding: '1.5rem',
                            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                            border: '1px solid rgba(0, 0, 0, 0.05)',
                            transition: 'all 0.3s'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{ position: 'relative', width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', background: '#e5e7eb', flexShrink: 0 }}>
                                <Image
                                    src={member.photo}
                                    alt={member.name}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1a1a1a' }}>{member.name}</h3>
                                <p style={{ fontSize: '0.875rem', color: '#3b82f6', fontWeight: 500 }}>{member.designation}</p>
                                {member.cluster && (
                                    <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.25rem' }}>Cluster: {member.cluster}</p>
                                )}
                            </div>
                        </div>

                        <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {member.description}
                        </p>

                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <Link
                                href={`/dashboard/staff/${member._id}`}
                                style={{
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    padding: '0.5rem 1rem',
                                    background: '#eff6ff',
                                    color: '#3b82f6',
                                    borderRadius: '0.5rem',
                                    textDecoration: 'none',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    transition: 'all 0.3s'
                                }}
                            >
                                <Eye style={{ width: '16px', height: '16px' }} />
                                View
                            </Link>
                            <Link
                                href={`/dashboard/staff/${member._id}/edit`}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '0.5rem 1rem',
                                    background: '#f9fafb',
                                    color: '#6b7280',
                                    borderRadius: '0.5rem',
                                    textDecoration: 'none',
                                    transition: 'all 0.3s'
                                }}
                            >
                                <Edit style={{ width: '16px', height: '16px' }} />
                            </Link>
                            <button
                                onClick={() => handleDelete(member._id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '0.5rem 1rem',
                                    background: '#fef2f2',
                                    color: '#dc2626',
                                    borderRadius: '0.5rem',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                            >
                                <Trash2 style={{ width: '16px', height: '16px' }} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredStaff.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: '#9ca3af' }}>
                    <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>
                        {searchTerm ? 'No staff found matching your search' : 'No staff members added yet'}
                    </p>
                    <p style={{ fontSize: '0.875rem' }}>Click "Add Staff" to create one</p>
                </div>
            )}
        </div>
    )
}
