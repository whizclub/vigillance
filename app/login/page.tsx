'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Shield, Loader2 } from 'lucide-react'
import Link from 'next/link'

export default function LoginPage() {
    const router = useRouter()
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            const data = await res.json()

            if (!res.ok) {
                setError(data.message || 'Login failed')
                setIsLoading(false)
                return
            }

            // Store user data in localStorage
            localStorage.setItem('user', JSON.stringify(data.user))

            // Redirect to dashboard
            router.push('/dashboard')
        } catch (err) {
            console.error('Login error:', err)
            setError('An error occurred. Please try again.')
            setIsLoading(false)
        }
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #eff6ff 0%, #f3e8ff 50%, #fce7f3 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated background */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                <div className="animate-pulse" style={{
                    position: 'absolute',
                    top: '5rem',
                    left: '2.5rem',
                    width: '18rem',
                    height: '18rem',
                    background: 'rgba(96, 165, 250, 0.2)',
                    borderRadius: '50%',
                    filter: 'blur(60px)'
                }}></div>
                <div className="animate-pulse" style={{
                    position: 'absolute',
                    bottom: '5rem',
                    right: '2.5rem',
                    width: '24rem',
                    height: '24rem',
                    background: 'rgba(167, 139, 250, 0.2)',
                    borderRadius: '50%',
                    filter: 'blur(60px)',
                    animationDelay: '1s'
                }}></div>
            </div>

            {/* Login Card */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '28rem', margin: '0 1rem' }}>
                <div className="animate-slide-up" style={{
                    background: 'white',
                    borderRadius: '1.5rem',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    padding: '2rem',
                    border: '1px solid rgba(0, 0, 0, 0.05)'
                }}>
                    {/* Logo */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                        <div style={{
                            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                            padding: '1rem',
                            borderRadius: '1.5rem',
                            boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)'
                        }}>
                            <Shield style={{ width: '3rem', height: '3rem', color: 'white' }} />
                        </div>
                    </div>

                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700, textAlign: 'center', marginBottom: '0.5rem' }}>
                        <span style={{
                            background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            color: 'transparent'
                        }}>
                            Vigilance Portal
                        </span>
                    </h1>
                    <p style={{ color: '#6b7280', textAlign: 'center', marginBottom: '2rem' }}>
                        Sign in to access your dashboard
                    </p>

                    {error && (
                        <div style={{
                            background: '#fef2f2',
                            border: '1px solid #fecaca',
                            color: '#b91c1c',
                            padding: '0.75rem 1rem',
                            borderRadius: '0.5rem',
                            marginBottom: '1rem',
                            fontSize: '0.875rem'
                        }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label htmlFor="email" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                Email Address
                            </label>
                            <input
                                id="email"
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
                                    transition: 'all 0.3s',
                                    fontSize: '1rem'
                                }}
                                placeholder="your.email@example.com"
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

                        <div>
                            <label htmlFor="password" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '0.5rem',
                                    outline: 'none',
                                    transition: 'all 0.3s',
                                    fontSize: '1rem'
                                }}
                                placeholder="••••••••"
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

                        <button
                            type="submit"
                            disabled={isLoading}
                            style={{
                                width: '100%',
                                background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                                color: 'white',
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                fontWeight: 600,
                                border: 'none',
                                cursor: isLoading ? 'not-allowed' : 'pointer',
                                opacity: isLoading ? 0.5 : 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                transition: 'all 0.3s',
                                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                            }}
                            onMouseEnter={(e) => {
                                if (!isLoading) {
                                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(59, 130, 246, 0.5)'
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)'
                            }}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 style={{ width: '1.25rem', height: '1.25rem' }} className="animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>

                    <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                        <Link href="/" style={{ fontSize: '0.875rem', color: '#6b7280', textDecoration: 'none', transition: 'color 0.3s' }}>
                            ← Back to Home
                        </Link>
                    </div>
                </div>

                {/* Info card */}
                <div style={{
                    marginTop: '1.5rem',
                    background: '#dbeafe',
                    border: '1px solid #bfdbfe',
                    borderRadius: '0.5rem',
                    padding: '1rem',
                    fontSize: '0.875rem',
                    color: '#1e40af'
                }}>
                    <p style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '1rem' }}>Login Credentials:</p>

                    <div style={{ marginBottom: '1rem' }}>
                        <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Super Admin:</p>
                        <p>Email: <strong>superadmin@apvigilance.gov.in</strong></p>
                        <p>Password: <strong>SuperAdmin123!</strong></p>
                    </div>

                    <div>
                        <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>District Admin:</p>
                        <p>Email: <strong>admin@apvigilance.gov.in</strong></p>
                        <p>Password: <strong>Admin123!</strong></p>
                    </div>
                </div>
            </div>
        </div>
    )
}
