import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import MetalsSection from '@/components/metals-section'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20">
        <HeroSection />
        <MetalsSection />

        {/* Footer */}
        <footer style={{
          background: 'linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #8b5cf6 100%)',
          color: 'white',
          padding: '4rem 0'
        }}>
          <div className="container" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
            <div className="text-center">
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                Andhra Pradesh Vigilance Team
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '2rem', maxWidth: '32rem', margin: '0 auto 2rem' }}>
                Committed to transparency, accountability, and sustainable mining practices across the state
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <a href="#" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', transition: 'color 0.3s' }}>About</a>
                <a href="#" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', transition: 'color 0.3s' }}>Contact</a>
                <a href="#" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', transition: 'color 0.3s' }}>Privacy</a>
                <a href="#" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', transition: 'color 0.3s' }}>Terms</a>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '2rem' }}>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem' }}>
                  © 2024 Andhra Pradesh Vigilance Team. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
