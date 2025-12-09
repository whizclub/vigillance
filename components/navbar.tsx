'use client'

import { Shield, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
        }}>
            <div className="container" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
                    {/* Logo */}
                    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                            borderRadius: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
                            transition: 'transform 0.3s ease'
                        }}>
                            <Shield style={{ width: '28px', height: '28px', color: 'white' }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#6b7280' }}>AP Government</div>
                            <div style={{
                                fontSize: '1.125rem',
                                fontWeight: 900,
                                background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                                color: 'transparent'
                            }}>
                                Vigilance
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <div style={{ display: 'none', gap: '2rem' }} className="desktop-nav">
                            <Link href="/" style={{ color: '#374151', fontWeight: 600, textDecoration: 'none', transition: 'color 0.3s' }}>
                                Home
                            </Link>
                            <Link href="/about" style={{ color: '#374151', fontWeight: 600, textDecoration: 'none', transition: 'color 0.3s' }}>
                                About
                            </Link>
                            <Link href="/contact" style={{ color: '#374151', fontWeight: 600, textDecoration: 'none', transition: 'color 0.3s' }}>
                                Contact
                            </Link>
                        </div>

                        {/* Login Button */}
                        <Link href="/login" className="desktop-nav" style={{
                            background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                            color: 'white',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '1rem',
                            fontWeight: 700,
                            textDecoration: 'none',
                            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
                            transition: 'all 0.3s ease',
                            display: 'none'
                        }}>
                            Login
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            style={{
                                display: 'block',
                                padding: '0.5rem',
                                borderRadius: '0.5rem',
                                border: 'none',
                                background: 'transparent',
                                cursor: 'pointer'
                            }}
                            className="mobile-menu-btn"
                        >
                            {mobileMenuOpen ? (
                                <X style={{ width: '24px', height: '24px', color: '#374151' }} />
                            ) : (
                                <Menu style={{ width: '24px', height: '24px', color: '#374151' }} />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="animate-fade-in" style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    borderTop: '1px solid rgba(0, 0, 0, 0.1)',
                    padding: '1.5rem 1rem'
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <Link
                            href="/"
                            style={{ color: '#374151', fontWeight: 600, padding: '0.5rem', textDecoration: 'none' }}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            href="/about"
                            style={{ color: '#374151', fontWeight: 600, padding: '0.5rem', textDecoration: 'none' }}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            About
                        </Link>
                        <Link
                            href="/contact"
                            style={{ color: '#374151', fontWeight: 600, padding: '0.5rem', textDecoration: 'none' }}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Contact
                        </Link>
                        <Link
                            href="/login"
                            style={{
                                background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                                color: 'white',
                                padding: '0.75rem 1.5rem',
                                borderRadius: '1rem',
                                fontWeight: 700,
                                textAlign: 'center',
                                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
                                textDecoration: 'none',
                                display: 'block'
                            }}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Login
                        </Link>
                    </div>
                </div>
            )}

            <style jsx>{`
                @media (min-width: 768px) {
                    .desktop-nav {
                        display: flex !important;
                    }
                    .mobile-menu-btn {
                        display: none !important;
                    }
                }
            `}</style>
        </nav>
    )
}
