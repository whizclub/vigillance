'use client'

import { ArrowRight, Shield, Users, Clock, Award, TrendingUp, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function HeroSection() {
    return (
        <>
            {/* Hero Section */}
            <section style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
            }}>
                {/* Animated Background Shapes */}
                <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                    <div className="animate-pulse" style={{
                        position: 'absolute',
                        top: '-96px',
                        left: '-96px',
                        width: '384px',
                        height: '384px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '50%',
                        filter: 'blur(60px)'
                    }}></div>
                    <div className="animate-pulse" style={{
                        position: 'absolute',
                        top: '33%',
                        right: '-128px',
                        width: '500px',
                        height: '500px',
                        background: 'rgba(147, 197, 253, 0.2)',
                        borderRadius: '50%',
                        filter: 'blur(60px)',
                        animationDelay: '2s'
                    }}></div>
                    <div className="animate-pulse" style={{
                        position: 'absolute',
                        bottom: 0,
                        left: '33%',
                        width: '320px',
                        height: '320px',
                        background: 'rgba(196, 181, 253, 0.2)',
                        borderRadius: '50%',
                        filter: 'blur(60px)',
                        animationDelay: '4s'
                    }}></div>
                </div>

                {/* Content */}
                <div className="container" style={{ position: 'relative', zIndex: 10, padding: '5rem 1rem', textAlign: 'center' }}>
                    {/* Badge */}
                    <div className="animate-fade-in" style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(20px)',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '9999px',
                        marginBottom: '2rem',
                        border: '1px solid rgba(255, 255, 255, 0.3)'
                    }}>
                        <Shield style={{ width: '20px', height: '20px', color: 'white' }} />
                        <span style={{ color: 'white', fontWeight: 600 }}>Government of Andhra Pradesh</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="animate-slide-up" style={{ fontSize: '4rem', fontWeight: 900, marginBottom: '1.5rem', color: 'white', lineHeight: 1.1, textShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
                        Andhra Pradesh
                        <br />
                        <span style={{
                            background: 'linear-gradient(to right, #fbbf24, #f97316)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            color: 'transparent'
                        }}>
                            Vigilance Team
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="animate-slide-up" style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.9)', marginBottom: '3rem', maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto', fontWeight: 300, animationDelay: '0.2s' }}>
                        Ensuring compliance and oversight in mining operations across Andhra Pradesh.
                        <br />
                        Professional vigilance management for a sustainable future.
                    </p>

                    {/* CTA Buttons */}
                    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', marginBottom: '4rem', animationDelay: '0.4s' }}>
                        <Link href="/login" className="btn" style={{
                            background: 'white',
                            color: '#8b5cf6',
                            padding: '1.25rem 2.5rem',
                            borderRadius: '1.5rem',
                            fontWeight: 700,
                            fontSize: '1.125rem',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease'
                        }}>
                            <Shield style={{ width: '24px', height: '24px' }} />
                            Access Dashboard
                            <ArrowRight style={{ width: '20px', height: '20px' }} />
                        </Link>

                        <Link href="/about" style={{
                            background: 'transparent',
                            color: 'white',
                            padding: '1.25rem 2.5rem',
                            borderRadius: '1.5rem',
                            fontWeight: 700,
                            fontSize: '1.125rem',
                            border: '2px solid rgba(255,255,255,0.5)',
                            backdropFilter: 'blur(10px)',
                            display: 'inline-flex',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease'
                        }}>
                            Learn More
                        </Link>
                    </div>

                    {/* Stats Row */}
                    <div className="animate-fade-in grid grid-cols-3-md" style={{ maxWidth: '64rem', margin: '0 auto', animationDelay: '0.6s' }}>
                        {[
                            { icon: MapPin, label: 'Districts Covered', value: '13+' },
                            { icon: Users, label: 'Active Personnel', value: '500+' },
                            { icon: Award, label: 'Operations Secured', value: '1000+' }
                        ].map((stat, index) => (
                            <div key={index} style={{
                                background: 'rgba(255, 255, 255, 0.1)',
                                backdropFilter: 'blur(20px)',
                                borderRadius: '1.5rem',
                                padding: '1.5rem',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                transition: 'all 0.3s ease'
                            }}>
                                <stat.icon style={{ width: '40px', height: '40px', color: '#fbbf24', margin: '0 auto 0.75rem' }} />
                                <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'white', marginBottom: '0.5rem' }}>{stat.value}</div>
                                <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="animate-bounce" style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)' }}>
                    <div style={{ width: '24px', height: '40px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.5)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '0.5rem' }}>
                        <div style={{ width: '6px', height: '12px', borderRadius: '9999px', background: 'rgba(255,255,255,0.7)' }}></div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '6rem 0', background: 'linear-gradient(to bottom, #f9fafb, white)' }}>
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 style={{ fontSize: '3rem', fontWeight: 900, color: '#1a1a1a', marginBottom: '1rem' }}>
                            Our Mission
                        </h2>
                        <p style={{ fontSize: '1.25rem', color: '#6b7280', maxWidth: '32rem', margin: '0 auto' }}>
                            Protecting natural resources through vigilant monitoring and enforcement
                        </p>
                    </div>

                    <div className="grid grid-cols-3-md">
                        {[
                            {
                                icon: Shield,
                                title: 'Quarry Operations',
                                desc: 'Professional monitoring of mining sites with real-time oversight and compliance checks',
                                gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                                color: '#3b82f6'
                            },
                            {
                                icon: Clock,
                                title: 'Equipment Oversight',
                                desc: 'Heavy machinery compliance checks and regular maintenance verification',
                                gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                                color: '#8b5cf6'
                            },
                            {
                                icon: TrendingUp,
                                title: 'Safety Inspections',
                                desc: 'Regular site assessments, safety audits, and environmental impact monitoring',
                                gradient: 'linear-gradient(135deg, #f97316, #ef4444)',
                                color: '#f97316'
                            }
                        ].map((item, index) => (
                            <div key={index} className="card">
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    background: item.gradient,
                                    borderRadius: '1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem',
                                    boxShadow: `0 10px 25px ${item.color}33`
                                }}>
                                    <item.icon style={{ width: '32px', height: '32px', color: 'white' }} />
                                </div>

                                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '1rem' }}>{item.title}</h3>
                                <p style={{ color: '#6b7280', lineHeight: 1.6 }}>{item.desc}</p>

                                <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', color: item.color, fontWeight: 600 }}>
                                    <span className="mr-2">Learn more</span>
                                    <ArrowRight style={{ width: '20px', height: '20px' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
