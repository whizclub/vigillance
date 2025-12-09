'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Plus, Loader2, Copy, Check } from 'lucide-react'
import { addUser } from '@/lib/credentials'

interface District {
    _id: string
    name: string
    code: string
}

interface Incharge {
    _id: string
    name: string
    email: string
    contactNumber?: string
    district: string
    createdAt: string
}

export default function DistrictInchargePage() {
    const { user } = useAuth()
    const [incharges, setIncharges] = useState<Incharge[]>([])
    const [districts, setDistricts] = useState<District[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [showCredentials, setShowCredentials] = useState(false)
    const [generatedCredentials, setGeneratedCredentials] = useState({ email: '', password: '' })
    const [copied, setCopied] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        contactNumber: '',
        districtId: ''
    })

    useEffect(() => {
        loadDistrictsFromStorage()
        loadInchargesFromStorage()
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

    const loadInchargesFromStorage = () => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem('district_incharges')
            if (stored) {
                setIncharges(JSON.parse(stored))
            }
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Generate password
        const password = 'Admin' + Math.random().toString(36).substring(2, 10) + '!'

        // Get selected district
        const selectedDistrict = districts.find(d => d._id === formData.districtId)
        if (!selectedDistrict) {
            alert('Please select a district')
            return
        }

        // Create user in credentials system
        const newUser = addUser({
            email: formData.email,
            password: password,
            name: formData.name,
            role: 'DISTRICT_INCHARGE',
            district: selectedDistrict.name,
            contactNumber: formData.contactNumber
        })

        // Store incharge info
        const newIncharge = {
            _id: Date.now().toString(),
            name: formData.name,
            email: formData.email,
            contactNumber: formData.contactNumber,
            district: selectedDistrict.name,
            createdAt: new Date().toISOString()
        }

        const updatedIncharges = [...incharges, newIncharge]
        setIncharges(updatedIncharges)
        localStorage.setItem('district_incharges', JSON.stringify(updatedIncharges))

        setGeneratedCredentials({ email: formData.email, password })
        setShowCredentials(true)
        setShowModal(false)
        setFormData({ name: '', email: '', contactNumber: '', districtId: '' })
    }

    const copyCredentials = () => {
        const text = `Email: ${generatedCredentials.email}\nPassword: ${generatedCredentials.password}`
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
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
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>
                        District Incharge
                    </h1>
                    <p style={{ color: '#6b7280' }}>Appoint and manage district vigilance managers</p>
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
                    Appoint Incharge
                </button>
            </div>

            {districts.length === 0 && (
                <div style={{
                    background: '#fef3c7',
                    border: '1px solid #fcd34d',
                    borderRadius: '1rem',
                    padding: '1rem',
                    marginBottom: '1.5rem'
                }}>
                    <p style={{ color: '#92400e', fontSize: '0.875rem' }}>
                        ⚠️ <strong>No districts created yet.</strong> Please create districts first before appointing incharges.
                    </p>
                </div>
            )}

            {/* Incharges Table */}
            <div style={{
                background: 'white',
                borderRadius: '1rem',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                overflow: 'hidden'
            }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#f9fafb' }}>
                        <tr>
                            <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>Name</th>
                            <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>Email</th>
                            <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>Contact</th>
                            <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>District</th>
                            <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>Created</th>
                        </tr>
                    </thead>
                    <tbody>
                        {incharges.map((incharge) => (
                            <tr key={incharge._id} style={{ borderTop: '1px solid #e5e7eb' }}>
                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: '#1a1a1a' }}>{incharge.name}</td>
                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>{incharge.email}</td>
                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>{incharge.contactNumber || '-'}</td>
                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        background: '#dbeafe',
                                        color: '#1e40af',
                                        borderRadius: '9999px',
                                        fontSize: '0.75rem',
                                        fontWeight: 500
                                    }}>
                                        {incharge.district}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
                                    {new Date(incharge.createdAt).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {incharges.length === 0 && (
                    <div style={{ padding: '4rem 2rem', textAlign: 'center', color: '#9ca3af' }}>
                        <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>No district incharges appointed yet</p>
                        <p style={{ fontSize: '0.875rem' }}>Click "Appoint Incharge" to create one</p>
                    </div>
                )}
            </div>

            {/* Create Modal */}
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
                        width: '100%'
                    }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                            Appoint District Incharge
                        </h2>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                    Full Name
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
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        border: '1px solid #d1d5db',
                                        borderRadius: '0.5rem',
                                        outline: 'none',
                                        fontSize: '1rem'
                                    }}
                                    placeholder="john@apvigilance.gov.in"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                    Contact Number
                                </label>
                                <input
                                    type="tel"
                                    value={formData.contactNumber}
                                    onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        border: '1px solid #d1d5db',
                                        borderRadius: '0.5rem',
                                        outline: 'none',
                                        fontSize: '1rem'
                                    }}
                                    placeholder="+91 9876543210"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                    District <span style={{ color: '#dc2626' }}>*</span>
                                </label>
                                <select
                                    required
                                    value={formData.districtId}
                                    onChange={(e) => setFormData({ ...formData, districtId: e.target.value })}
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
                                    <option value="">Select District</option>
                                    {districts.map((district) => (
                                        <option key={district._id} value={district._id}>
                                            {district.name} ({district.code})
                                        </option>
                                    ))}
                                </select>
                                {districts.length === 0 && (
                                    <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.5rem' }}>
                                        Please create districts first
                                    </p>
                                )}
                            </div>

                            <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '1rem' }}>
                                <button
                                    type="submit"
                                    disabled={districts.length === 0}
                                    style={{
                                        flex: 1,
                                        background: districts.length === 0 ? '#9ca3af' : 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                                        color: 'white',
                                        padding: '0.75rem',
                                        borderRadius: '0.5rem',
                                        fontWeight: 600,
                                        border: 'none',
                                        cursor: districts.length === 0 ? 'not-allowed' : 'pointer',
                                        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                                    }}
                                >
                                    Create Account
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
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

            {/* Credentials Modal */}
            {showCredentials && (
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
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', color: '#10b981' }}>
                            Account Created!
                        </h2>
                        <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
                            Login credentials have been generated. Please save these securely:
                        </p>

                        <div style={{
                            background: '#f9fafb',
                            border: '1px solid #e5e7eb',
                            borderRadius: '0.5rem',
                            padding: '1rem',
                            marginBottom: '1.5rem'
                        }}>
                            <div style={{ marginBottom: '0.75rem' }}>
                                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>Email:</p>
                                <p style={{ fontFamily: 'monospace', fontWeight: 600 }}>{generatedCredentials.email}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>Password:</p>
                                <p style={{ fontFamily: 'monospace', fontWeight: 600 }}>{generatedCredentials.password}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <button
                                onClick={copyCredentials}
                                style={{
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    background: '#3b82f6',
                                    color: 'white',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    fontWeight: 600,
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                {copied ? <Check style={{ width: '20px', height: '20px' }} /> : <Copy style={{ width: '20px', height: '20px' }} />}
                                {copied ? 'Copied!' : 'Copy Credentials'}
                            </button>
                            <button
                                onClick={() => setShowCredentials(false)}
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
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
