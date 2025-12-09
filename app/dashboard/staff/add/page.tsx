'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Loader2, Upload, X, AlertCircle } from 'lucide-react'
import Image from 'next/image'

interface District {
    _id: string
    name: string
    clusters: Array<{ id: string; name: string }>
}

export default function AddStaffPage() {
    const router = useRouter()
    const { user } = useAuth()
    const [isLoading, setIsLoading] = useState(false)
    const [districts, setDistricts] = useState<District[]>([])
    const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null)
    const [photoPreview, setPhotoPreview] = useState('')
    const [photoFile, setPhotoFile] = useState<File | null>(null)
    const [showWarning, setShowWarning] = useState(false)
    const [warningMessage, setWarningMessage] = useState('')
    const [formData, setFormData] = useState({
        name: '',
        designation: '',
        description: '',
        districtId: '',
        cluster: ''
    })

    useEffect(() => {
        loadDistrictsAndCheck()
    }, [])

    useEffect(() => {
        if (user?.district && user?.role === 'DISTRICT_INCHARGE') {
            const district = districts.find(d => d.name === user.district)
            if (district) {
                setFormData(prev => ({ ...prev, districtId: district._id }))
                setSelectedDistrict(district)
            }
        }
    }, [user, districts])

    const loadDistrictsAndCheck = () => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem('districts')
            if (stored) {
                const districtData = JSON.parse(stored)
                setDistricts(districtData)

                // Check if any districts exist
                if (districtData.length === 0) {
                    setShowWarning(true)
                    setWarningMessage('⚠️ No districts created yet! Please create districts first from the Districts page.')
                }
            } else {
                setShowWarning(true)
                setWarningMessage('⚠️ No districts created yet! Please create districts first from the Districts page.')
            }
        }
    }

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setPhotoFile(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setPhotoPreview(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleDistrictChange = (districtId: string) => {
        setFormData({ ...formData, districtId, cluster: '' })
        const district = districts.find(d => d._id === districtId)
        setSelectedDistrict(district || null)

        // Check if selected district has clusters
        if (district && district.clusters.length === 0) {
            setShowWarning(true)
            setWarningMessage(`⚠️ District "${district.name}" has no clusters! Please add clusters to this district first.`)
        } else {
            setShowWarning(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Validation checks
        if (districts.length === 0) {
            alert('❌ Cannot add staff: No districts created!\n\nPlease create a district first from the Districts page.')
            return
        }

        if (!formData.districtId) {
            alert('❌ Please select a district!')
            return
        }

        if (!selectedDistrict || selectedDistrict.clusters.length === 0) {
            alert(`❌ Cannot add staff: District "${selectedDistrict?.name || 'selected'}" has no clusters!\n\nPlease add clusters to this district first.`)
            return
        }

        if (!formData.cluster) {
            alert('❌ Please select a cluster!')
            return
        }

        if (!photoFile) {
            alert('❌ Please upload a photo!')
            return
        }

        // Mock implementation - show success
        alert(`✅ Staff member "${formData.name}" would be added to:\n\nDistrict: ${selectedDistrict.name}\nCluster: ${formData.cluster}\n\n(Database removed, this is a demo)`)
        router.push('/dashboard/staff')
    }

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ maxWidth: '42rem', margin: '0 auto' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>
                    Add Staff Member
                </h1>
                <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
                    Create a new vigilance team staff profile
                </p>

                {/* Warning Alert */}
                {showWarning && (
                    <div style={{
                        background: '#fef3c7',
                        border: '2px solid #fbbf24',
                        borderRadius: '1rem',
                        padding: '1rem 1.5rem',
                        marginBottom: '1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem'
                    }}>
                        <AlertCircle style={{ width: '24px', height: '24px', color: '#d97706', flexShrink: 0 }} />
                        <div style={{ flex: 1 }}>
                            <p style={{ color: '#92400e', fontWeight: 600, marginBottom: '0.25rem' }}>
                                Setup Required
                            </p>
                            <p style={{ color: '#78350f', fontSize: '0.875rem' }}>
                                {warningMessage}
                            </p>
                        </div>
                        <button
                            onClick={() => router.push('/dashboard/districts')}
                            style={{
                                padding: '0.5rem 1rem',
                                background: '#f59e0b',
                                color: 'white',
                                borderRadius: '0.5rem',
                                border: 'none',
                                cursor: 'pointer',
                                fontWeight: 600,
                                fontSize: '0.875rem',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            Go to Districts
                        </button>
                    </div>
                )}

                <div style={{
                    background: 'white',
                    borderRadius: '1rem',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                    padding: '2rem'
                }}>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {/* Photo Upload */}
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                Photo <span style={{ color: '#dc2626' }}>*</span>
                            </label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                {photoPreview ? (
                                    <div style={{ position: 'relative', width: '128px', height: '128px', borderRadius: '50%', overflow: 'hidden', background: '#e5e7eb' }}>
                                        <Image
                                            src={photoPreview}
                                            alt="Preview"
                                            fill
                                            style={{ objectFit: 'cover' }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setPhotoPreview('')
                                                setPhotoFile(null)
                                            }}
                                            style={{
                                                position: 'absolute',
                                                top: '8px',
                                                right: '8px',
                                                padding: '4px',
                                                background: '#dc2626',
                                                color: 'white',
                                                borderRadius: '50%',
                                                border: 'none',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            <X style={{ width: '16px', height: '16px' }} />
                                        </button>
                                    </div>
                                ) : (
                                    <div style={{
                                        width: '128px',
                                        height: '128px',
                                        borderRadius: '50%',
                                        background: '#f3f4f6',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: '2px dashed #d1d5db'
                                    }}>
                                        <Upload style={{ width: '32px', height: '32px', color: '#9ca3af' }} />
                                    </div>
                                )}

                                <div style={{ flex: 1 }}>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handlePhotoChange}
                                        style={{ display: 'none' }}
                                        id="photo-upload"
                                    />
                                    <label
                                        htmlFor="photo-upload"
                                        style={{
                                            display: 'inline-block',
                                            padding: '0.75rem 1.5rem',
                                            background: '#3b82f6',
                                            color: 'white',
                                            borderRadius: '0.5rem',
                                            cursor: 'pointer',
                                            fontWeight: 600,
                                            transition: 'all 0.3s'
                                        }}
                                    >
                                        Choose Photo
                                    </label>
                                    <p style={{ fontSize: '0.875rem', color: '#9ca3af', marginTop: '0.5rem' }}>
                                        Upload a professional photo (JPG, PNG)
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Name */}
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                Full Name <span style={{ color: '#dc2626' }}>*</span>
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
                                placeholder="Enter full name"
                            />
                        </div>

                        {/* Designation */}
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                Designation <span style={{ color: '#dc2626' }}>*</span>
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.designation}
                                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '0.5rem',
                                    outline: 'none',
                                    fontSize: '1rem'
                                }}
                                placeholder="e.g., Senior Inspector, Field Officer"
                            />
                        </div>

                        {/* District */}
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                District <span style={{ color: '#dc2626' }}>*</span>
                            </label>
                            <select
                                required
                                value={formData.districtId}
                                onChange={(e) => handleDistrictChange(e.target.value)}
                                disabled={user?.role === 'DISTRICT_INCHARGE'}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '0.5rem',
                                    outline: 'none',
                                    fontSize: '1rem',
                                    background: user?.role === 'DISTRICT_INCHARGE' ? '#f3f4f6' : 'white',
                                    cursor: user?.role === 'DISTRICT_INCHARGE' ? 'not-allowed' : 'pointer'
                                }}
                            >
                                <option value="">Select District</option>
                                {districts.map((district) => (
                                    <option key={district._id} value={district._id}>
                                        {district.name} ({district.clusters.length} clusters)
                                    </option>
                                ))}
                            </select>
                            {districts.length === 0 && (
                                <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.5rem' }}>
                                    ⚠️ No districts available. Please create districts first.
                                </p>
                            )}
                        </div>

                        {/* Cluster */}
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                Cluster <span style={{ color: '#dc2626' }}>*</span>
                            </label>
                            <select
                                required
                                value={formData.cluster}
                                onChange={(e) => setFormData({ ...formData, cluster: e.target.value })}
                                disabled={!selectedDistrict || selectedDistrict.clusters.length === 0}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '0.5rem',
                                    outline: 'none',
                                    fontSize: '1rem',
                                    background: (!selectedDistrict || selectedDistrict.clusters.length === 0) ? '#f3f4f6' : 'white',
                                    cursor: (!selectedDistrict || selectedDistrict.clusters.length === 0) ? 'not-allowed' : 'pointer'
                                }}
                            >
                                <option value="">
                                    {!selectedDistrict
                                        ? 'Select district first'
                                        : selectedDistrict.clusters.length === 0
                                            ? 'No clusters in this district'
                                            : 'Select Cluster'}
                                </option>
                                {selectedDistrict?.clusters.map((cluster) => (
                                    <option key={cluster.id} value={cluster.name}>
                                        {cluster.name}
                                    </option>
                                ))}
                            </select>
                            {selectedDistrict && selectedDistrict.clusters.length === 0 && (
                                <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.5rem' }}>
                                    ⚠️ This district has no clusters. Please add clusters to the district first.
                                </p>
                            )}
                        </div>

                        {/* Description */}
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                Description <span style={{ color: '#dc2626' }}>*</span>
                            </label>
                            <textarea
                                required
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                rows={4}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '0.5rem',
                                    outline: 'none',
                                    fontSize: '1rem',
                                    resize: 'vertical'
                                }}
                                placeholder="Enter staff member's background, experience, and responsibilities..."
                            />
                        </div>

                        {/* Submit */}
                        <div style={{ display: 'flex', gap: '1rem', paddingTop: '1rem' }}>
                            <button
                                type="submit"
                                disabled={isLoading || districts.length === 0}
                                style={{
                                    flex: 1,
                                    background: (isLoading || districts.length === 0) ? '#9ca3af' : 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                                    color: 'white',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    fontWeight: 600,
                                    border: 'none',
                                    cursor: (isLoading || districts.length === 0) ? 'not-allowed' : 'pointer',
                                    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    opacity: (isLoading || districts.length === 0) ? 0.5 : 1
                                }}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 style={{ width: '20px', height: '20px' }} className="animate-spin" />
                                        Creating...
                                    </>
                                ) : (
                                    'Create Staff Profile'
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => router.back()}
                                style={{
                                    padding: '0.75rem 2rem',
                                    background: '#e5e7eb',
                                    color: '#374151',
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
        </div>
    )
}
