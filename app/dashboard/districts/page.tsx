'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Loader2, Users, Calendar } from 'lucide-react'

interface Cluster {
    id: string
    name: string
}

interface District {
    _id: string
    name: string
    code: string
    clusters: Cluster[]
}

export default function DistrictsPage() {
    const [districts, setDistricts] = useState<District[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [showClusterModal, setShowClusterModal] = useState(false)
    const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null)
    const [editingDistrict, setEditingDistrict] = useState<District | null>(null)
    const [formData, setFormData] = useState({
        name: '',
        code: '',
        clusters: [] as Cluster[]
    })
    const [clusterInput, setClusterInput] = useState('')

    useEffect(() => {
        loadDistrictsFromStorage()
        setIsLoading(false)
    }, [])

    const loadDistrictsFromStorage = () => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem('districts')
            if (stored) {
                setDistricts(JSON.parse(stored))
            }
        }
    }

    const saveDistrictsToStorage = (districtsData: District[]) => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('districts', JSON.stringify(districtsData))
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (editingDistrict) {
            const updatedDistricts = districts.map(d =>
                d._id === editingDistrict._id ? { ...editingDistrict, ...formData } : d
            )
            setDistricts(updatedDistricts)
            saveDistrictsToStorage(updatedDistricts)
        } else {
            const newDistrict: District = {
                _id: Date.now().toString(),
                ...formData
            }
            const updatedDistricts = [...districts, newDistrict]
            setDistricts(updatedDistricts)
            saveDistrictsToStorage(updatedDistricts)
        }

        setShowModal(false)
        resetForm()
    }

    const handleDelete = (id: string) => {
        if (!confirm('Are you sure you want to delete this district?')) return
        const updatedDistricts = districts.filter(d => d._id !== id)
        setDistricts(updatedDistricts)
        saveDistrictsToStorage(updatedDistricts)
    }

    const handleEdit = (district: District) => {
        setEditingDistrict(district)
        setFormData({
            name: district.name,
            code: district.code,
            clusters: district.clusters
        })
        setShowModal(true)
    }

    const addCluster = () => {
        if (!clusterInput.trim()) return

        const newCluster: Cluster = {
            id: Date.now().toString(),
            name: clusterInput.trim()
        }

        setFormData({
            ...formData,
            clusters: [...formData.clusters, newCluster]
        })
        setClusterInput('')
    }

    const removeCluster = (id: string) => {
        setFormData({
            ...formData,
            clusters: formData.clusters.filter(c => c.id !== id)
        })
    }

    const resetForm = () => {
        setFormData({ name: '', code: '', clusters: [] })
        setEditingDistrict(null)
        setClusterInput('')
    }

    const openClusterDetails = (district: District) => {
        setSelectedDistrict(district)
        setShowClusterModal(true)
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
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>Districts</h1>
                    <p style={{ color: '#6b7280' }}>Manage districts and clusters</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '0.5rem',
                        border: 'none',
                        cursor: 'pointer',
                        fontWeight: 600,
                        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
                        transition: 'all 0.3s'
                    }}
                >
                    <Plus style={{ width: '20px', height: '20px' }} />
                    Add District
                </button>
            </div>

            {/* Districts Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.5rem'
            }}>
                {districts.map((district) => (
                    <div
                        key={district._id}
                        style={{
                            background: 'white',
                            borderRadius: '1rem',
                            padding: '1.5rem',
                            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                            border: '1px solid rgba(0, 0, 0, 0.05)',
                            transition: 'all 0.3s'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1a1a1a' }}>{district.name}</h3>
                                <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>Code: {district.code}</p>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                    onClick={() => handleEdit(district)}
                                    style={{
                                        padding: '0.5rem',
                                        color: '#3b82f6',
                                        background: 'transparent',
                                        border: 'none',
                                        borderRadius: '0.5rem',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s'
                                    }}
                                >
                                    <Edit style={{ width: '16px', height: '16px' }} />
                                </button>
                                <button
                                    onClick={() => handleDelete(district._id)}
                                    style={{
                                        padding: '0.5rem',
                                        color: '#dc2626',
                                        background: 'transparent',
                                        border: 'none',
                                        borderRadius: '0.5rem',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s'
                                    }}
                                >
                                    <Trash2 style={{ width: '16px', height: '16px' }} />
                                </button>
                            </div>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>Clusters ({district.clusters.length}):</p>
                                {district.clusters.length > 0 && (
                                    <button
                                        onClick={() => openClusterDetails(district)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.25rem',
                                            fontSize: '0.75rem',
                                            color: '#3b82f6',
                                            background: 'transparent',
                                            border: 'none',
                                            cursor: 'pointer',
                                            fontWeight: 500
                                        }}
                                    >
                                        <Users style={{ width: '14px', height: '14px' }} />
                                        View Details
                                    </button>
                                )}
                            </div>
                            {district.clusters.length > 0 ? (
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {district.clusters.map((cluster) => (
                                        <button
                                            key={cluster.id}
                                            onClick={() => openClusterDetails(district)}
                                            style={{
                                                padding: '0.25rem 0.75rem',
                                                background: '#dbeafe',
                                                color: '#1e40af',
                                                borderRadius: '9999px',
                                                fontSize: '0.75rem',
                                                fontWeight: 500,
                                                border: 'none',
                                                cursor: 'pointer',
                                                transition: 'all 0.3s'
                                            }}
                                        >
                                            {cluster.name}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>No clusters</p>
                            )}
                        </div>

                        {/* Quick Actions */}
                        <div style={{ paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                <button
                                    onClick={() => openClusterDetails(district)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.5rem',
                                        padding: '0.5rem',
                                        background: '#f0fdf4',
                                        color: '#15803d',
                                        border: '1px solid #bbf7d0',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.75rem',
                                        fontWeight: 500,
                                        cursor: 'pointer',
                                        transition: 'all 0.3s'
                                    }}
                                >
                                    <Users style={{ width: '14px', height: '14px' }} />
                                    Staff & Shifts
                                </button>
                                <button
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.5rem',
                                        padding: '0.5rem',
                                        background: '#fef3c7',
                                        color: '#92400e',
                                        border: '1px solid #fde68a',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.75rem',
                                        fontWeight: 500,
                                        cursor: 'pointer'
                                    }}
                                >
                                    <Calendar style={{ width: '14px', height: '14px' }} />
                                    {0} Active Shifts
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {districts.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: '#9ca3af' }}>
                    <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>No districts yet</p>
                    <p>Click "Add District" to create one</p>
                </div>
            )}

            {/* Create/Edit Modal */}
            {showModal && (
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
                        width: '100%',
                        maxHeight: '90vh',
                        overflowY: 'auto'
                    }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                            {editingDistrict ? 'Edit District' : 'Add New District'}
                        </h2>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                    District Name
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        border: '1px solid #d1d5db',
                                        borderRadius: '0.5rem',
                                        outline: 'none',
                                        fontSize: '1rem'
                                    }}
                                    placeholder="e.g., Visakhapatnam"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                    District Code
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.code}
                                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        border: '1px solid #d1d5db',
                                        borderRadius: '0.5rem',
                                        outline: 'none',
                                        fontSize: '1rem',
                                        textTransform: 'uppercase'
                                    }}
                                    placeholder="e.g., VSK"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                    Clusters
                                </label>
                                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                    <input
                                        type="text"
                                        value={clusterInput}
                                        onChange={(e) => setClusterInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCluster())}
                                        style={{
                                            flex: 1,
                                            padding: '0.5rem 1rem',
                                            border: '1px solid #d1d5db',
                                            borderRadius: '0.5rem',
                                            outline: 'none'
                                        }}
                                        placeholder="Enter cluster name"
                                    />
                                    <button
                                        type="button"
                                        onClick={addCluster}
                                        style={{
                                            padding: '0.5rem 1rem',
                                            background: '#3b82f6',
                                            color: 'white',
                                            borderRadius: '0.5rem',
                                            border: 'none',
                                            cursor: 'pointer',
                                            fontWeight: 500
                                        }}
                                    >
                                        Add
                                    </button>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {formData.clusters.map((cluster) => (
                                        <span
                                            key={cluster.id}
                                            style={{
                                                padding: '0.25rem 0.75rem',
                                                background: '#dbeafe',
                                                color: '#1e40af',
                                                borderRadius: '9999px',
                                                fontSize: '0.875rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.5rem'
                                            }}
                                        >
                                            {cluster.name}
                                            <button
                                                type="button"
                                                onClick={() => removeCluster(cluster.id)}
                                                style={{
                                                    color: '#1e3a8a',
                                                    background: 'transparent',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    fontSize: '1.25rem',
                                                    lineHeight: 1
                                                }}
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                                <button
                                    type="submit"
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
                                    {editingDistrict ? 'Update' : 'Create'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowModal(false)
                                        resetForm()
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
                        </form>
                    </div>
                </div>
            )}

            {/* Cluster Details Modal */}
            {showClusterModal && selectedDistrict && (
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
                        maxWidth: '42rem',
                        width: '100%',
                        maxHeight: '90vh',
                        overflowY: 'auto'
                    }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                            {selectedDistrict.name}
                        </h2>
                        <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
                            Cluster Details, Staff & Shift Allocations
                        </p>

                        {selectedDistrict.clusters.map((cluster) => (
                            <div key={cluster.id} style={{
                                background: '#f9fafb',
                                borderRadius: '1rem',
                                padding: '1.5rem',
                                marginBottom: '1rem',
                                border: '1px solid #e5e7eb'
                            }}>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1a1a1a', marginBottom: '1rem' }}>
                                    📍 {cluster.name}
                                </h3>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div style={{
                                        background: 'white',
                                        padding: '1rem',
                                        borderRadius: '0.5rem',
                                        border: '1px solid #e5e7eb'
                                    }}>
                                        <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.25rem' }}>Staff Assigned</p>
                                        <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1a1a1a' }}>0</p>
                                        <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>vigilance officers</p>
                                    </div>
                                    <div style={{
                                        background: 'white',
                                        padding: '1rem',
                                        borderRadius: '0.5rem',
                                        border: '1px solid #e5e7eb'
                                    }}>
                                        <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.25rem' }}>Active Shifts</p>
                                        <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1a1a1a' }}>0</p>
                                        <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>shifts scheduled</p>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <button
                            onClick={() => setShowClusterModal(false)}
                            style={{
                                width: '100%',
                                background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                                color: 'white',
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                fontWeight: 600,
                                border: 'none',
                                cursor: 'pointer',
                                marginTop: '1rem'
                            }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
