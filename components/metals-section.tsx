'use client'

import { Gem, Mountain, Factory, Cpu, LineChart, Sparkles } from 'lucide-react'

export default function MetalsSection() {
    const metals = [
        {
            icon: Mountain,
            name: 'Granite',
            description: 'High-quality building stone with exceptional durability and aesthetic appeal',
            color: '#64748b',
            bgColor: '#f1f5f9'
        },
        {
            icon: Gem,
            name: 'Limestone',
            description: 'Essential for cement production and industrial applications',
            color: '#0891b2',
            bgColor: '#ecfeff'
        },
        {
            icon: Factory,
            name: 'Iron Ore',
            description: 'Critical resource for steel manufacturing and infrastructure development',
            color: '#475569',
            bgColor: '#f8fafc'
        },
        {
            icon: Cpu,
            name: 'Bauxite',
            description: 'Primary ore for aluminum production with diverse industrial uses',
            color: '#06b6d4',
            bgColor: '#cffafe'
        },
        {
            icon: LineChart,
            name: 'Manganese',
            description: 'Vital element in steel alloy production and battery technology',
            color: '#64748b',
            bgColor: '#f1f5f9'
        },
        {
            icon: Sparkles,
            name: 'Quartz',
            description: 'Used in electronics, glass manufacturing, and precision instruments',
            color: '#0891b2',
            bgColor: '#ecfeff'
        }
    ]

    return (
        <section style={{ padding: '6rem 0', background: 'white' }}>
            <div className="container">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: '#e0f2fe',
                        padding: '0.5rem 1rem',
                        borderRadius: '9999px',
                        marginBottom: '1rem'
                    }}>
                        <Gem style={{ width: '20px', height: '20px', color: '#0891b2' }} />
                        <span style={{ color: '#0e7490', fontWeight: 600, fontSize: '0.875rem' }}>Mineral Resources</span>
                    </div>
                    <h2 style={{ fontSize: '3rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>
                        Mining Operations We Monitor
                    </h2>
                    <p style={{ fontSize: '1.25rem', color: '#64748b', maxWidth: '48rem', margin: '0 auto' }}>
                        Comprehensive oversight of mineral extraction across Andhra Pradesh with strict compliance and quality standards
                    </p>
                </div>

                {/* Metals Grid */}
                <div className="grid grid-cols-3-md">
                    {metals.map((metal, index) => (
                        <div
                            key={index}
                            className="card"
                            style={{ position: 'relative', overflow: 'hidden' }}
                        >
                            {/* Icon */}
                            <div style={{
                                width: '64px',
                                height: '64px',
                                background: `linear-gradient(135deg, ${metal.color}, ${metal.color}dd)`,
                                borderRadius: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1.5rem',
                                boxShadow: `0 10px 25px ${metal.color}33`,
                                transition: 'all 0.3s ease'
                            }}>
                                <metal.icon style={{ width: '32px', height: '32px', color: 'white' }} />
                            </div>

                            {/* Title */}
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', marginBottom: '0.75rem' }}>
                                {metal.name}
                            </h3>

                            {/* Description */}
                            <p style={{ color: '#64748b', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                                {metal.description}
                            </p>

                            {/* Monitoring Standards */}
                            <div style={{
                                background: metal.bgColor,
                                borderRadius: '1rem',
                                padding: '1rem',
                                border: `1px solid ${metal.color}22`
                            }}>
                                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#334155', marginBottom: '0.5rem' }}>
                                    Monitoring Standards:
                                </div>
                                <ul style={{ fontSize: '0.875rem', color: '#64748b', listStyle: 'none', padding: 0, margin: 0 }}>
                                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                        <span style={{ color: '#0891b2', marginTop: '0.125rem' }}>✓</span>
                                        <span>Quality testing & certification</span>
                                    </li>
                                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                        <span style={{ color: '#0891b2', marginTop: '0.125rem' }}>✓</span>
                                        <span>Environmental compliance</span>
                                    </li>
                                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                                        <span style={{ color: '#0891b2', marginTop: '0.125rem' }}>✓</span>
                                        <span>Safety protocol adherence</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Decorative Element */}
                            <div style={{
                                position: 'absolute',
                                bottom: '-24px',
                                right: '-24px',
                                width: '128px',
                                height: '128px',
                                background: `linear-gradient(135deg, ${metal.color}, ${metal.color}dd)`,
                                opacity: 0.03,
                                borderRadius: '50%',
                                transition: 'transform 0.7s ease'
                            }}></div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-16">
                    <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>
                        Want to learn more about our monitoring processes?
                    </p>
                    <button style={{
                        background: 'linear-gradient(135deg, #475569, #0891b2)',
                        color: 'white',
                        padding: '1rem 2rem',
                        borderRadius: '1rem',
                        fontWeight: 700,
                        boxShadow: '0 10px 25px rgba(71, 85, 105, 0.3)',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                    }}>
                        View Full Documentation
                    </button>
                </div>
            </div>
        </section>
    )
}
