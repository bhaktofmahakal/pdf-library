'use client'

import Link from 'next/link'
import { FileText, Crown, Star, Shield, Zap } from 'lucide-react'

export default function HomePage() {
  return (
    <>
      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }
        .fade-in-up-delay {
          animation: fadeInUp 0.8s ease-out 0.3s both;
        }
      `}</style>
      
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated Background Elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: '300px',
          height: '300px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          top: '60%',
          right: '10%',
          width: '200px',
          height: '200px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite reverse'
        }}></div>
        
        {/* Header */}
        <header style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '2rem 1rem',
          position: 'relative',
          zIndex: 10
        }}>
          <nav style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center' 
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem' 
            }}>
              <div style={{
                padding: '0.75rem',
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '1rem',
                backdropFilter: 'blur(10px)'
              }}>
                <FileText style={{ 
                  width: '2rem', 
                  height: '2rem', 
                  color: 'white' 
                }} />
              </div>
              <h1 style={{ 
                fontSize: '1.75rem', 
                fontWeight: '800', 
                color: 'white',
                textShadow: '0 2px 4px rgba(0,0,0,0.3)'
              }}>
                PDF Library
              </h1>
            </div>
            <div style={{ 
              display: 'flex', 
              gap: '1rem' 
            }}>
              <Link href="/login">
                <button style={{
                  padding: '0.75rem 1.5rem',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  borderRadius: '0.75rem',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                }}
                onMouseEnter={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                  target.style.transform = 'translateY(-2px)';
                  target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  target.style.transform = 'translateY(0)';
                  target.style.boxShadow = 'none';
                }}>
                  Sign In
                </button>
              </Link>
              <Link href="/login">
                <button style={{
                  padding: '0.75rem 1.5rem',
                  border: 'none',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: '#667eea',
                  borderRadius: '0.75rem',
                  fontSize: '0.875rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}
                onMouseEnter={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.backgroundColor = 'white';
                  target.style.transform = 'translateY(-2px)';
                  target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
                }}
                onMouseLeave={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                  target.style.transform = 'translateY(0)';
                  target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                }}>
                  Get Started
                </button>
              </Link>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <main style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '4rem 1rem',
          position: 'relative',
          zIndex: 10
        }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="fade-in-up" style={{ 
              fontSize: '3.5rem', 
              fontWeight: '900', 
              color: 'white',
              marginBottom: '1.5rem',
              textShadow: '0 4px 8px rgba(0,0,0,0.3)',
              lineHeight: '1.1'
            }}>
              Your Premium PDF
              <br />
              <span style={{ 
                background: 'linear-gradient(45deg, #fbbf24, #f59e0b)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Library
              </span>
            </h2>
            <p className="fade-in-up-delay" style={{ 
              fontSize: '1.25rem', 
              color: 'rgba(255, 255, 255, 0.9)',
              marginBottom: '2rem',
              maxWidth: '600px',
              margin: '0 auto 2rem auto',
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}>
              Access thousands of premium PDFs, research papers, and exclusive content. 
              Join our community of learners and professionals.
            </p>
            <div className="fade-in-up-delay" style={{ 
              display: 'flex', 
              gap: '1rem', 
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <Link href="/login">
                <button style={{
                  padding: '1rem 2rem',
                  backgroundColor: '#fbbf24',
                  color: '#1f2937',
                  border: 'none',
                  borderRadius: '1rem',
                  fontSize: '1.125rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 25px rgba(251, 191, 36, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onMouseEnter={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.backgroundColor = '#f59e0b';
                  target.style.transform = 'translateY(-3px)';
                  target.style.boxShadow = '0 12px 35px rgba(251, 191, 36, 0.6)';
                }}
                onMouseLeave={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.backgroundColor = '#fbbf24';
                  target.style.transform = 'translateY(0)';
                  target.style.boxShadow = '0 8px 25px rgba(251, 191, 36, 0.4)';
                }}>
                  <Crown style={{ width: '1.25rem', height: '1.25rem' }} />
                  Start Free Trial
                </button>
              </Link>
              <Link href="/dashboard">
                <button style={{
                  padding: '1rem 2rem',
                  border: '2px solid rgba(255, 255, 255, 0.5)',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  borderRadius: '1rem',
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onMouseEnter={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                  target.style.transform = 'translateY(-3px)';
                  target.style.boxShadow = '0 12px 35px rgba(0,0,0,0.3)';
                }}
                onMouseLeave={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  target.style.transform = 'translateY(0)';
                  target.style.boxShadow = 'none';
                }}>
                  <FileText style={{ width: '1.25rem', height: '1.25rem' }} />
                  Browse Library
                </button>
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginTop: '4rem'
          }}>
            {[
              {
                icon: <Star style={{ width: '2rem', height: '2rem', color: '#fbbf24' }} />,
                title: 'Premium Content',
                description: 'Access exclusive PDFs, research papers, and professional documents curated by experts.'
              },
              {
                icon: <Shield style={{ width: '2rem', height: '2rem', color: '#10b981' }} />,
                title: 'Secure & Private',
                description: 'Your data is protected with enterprise-grade security and privacy controls.'
              },
              {
                icon: <Zap style={{ width: '2rem', height: '2rem', color: '#8b5cf6' }} />,
                title: 'Instant Access',
                description: 'Download and access your PDFs instantly with our lightning-fast delivery system.'
              }
            ].map((feature, index) => (
              <div key={index} style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '1.5rem',
                padding: '2rem',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                const target = e.target as HTMLDivElement;
                target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                target.style.transform = 'translateY(-5px)';
                target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                const target = e.target as HTMLDivElement;
                target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                target.style.transform = 'translateY(0)';
                target.style.boxShadow = 'none';
              }}>
                <div style={{ marginBottom: '1rem' }}>
                  {feature.icon}
                </div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: '1rem',
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  lineHeight: '1.6',
                  textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Pricing Section */}
          <div style={{ 
            textAlign: 'center', 
            marginTop: '6rem',
            marginBottom: '4rem'
          }}>
            <h3 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              color: 'white',
              marginBottom: '3rem',
              textShadow: '0 4px 8px rgba(0,0,0,0.3)'
            }}>
              Simple Pricing
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
              maxWidth: '800px',
              margin: '0 auto'
            }}>
              {/* Free Plan */}
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '1.5rem',
                padding: '2rem',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease'
              }}>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: '1rem'
                }}>
                  Free
                </h4>
                <div style={{
                  fontSize: '3rem',
                  fontWeight: '900',
                  color: 'white',
                  marginBottom: '1rem'
                }}>
                  $0
                </div>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  marginBottom: '2rem'
                }}>
                  Access to basic PDFs and community content
                </p>
                <Link href="/login">
                  <button style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    borderRadius: '0.75rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}>
                    Get Started
                  </button>
                </Link>
              </div>

              {/* Pro Plan */}
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                borderRadius: '1.5rem',
                padding: '2rem',
                backdropFilter: 'blur(10px)',
                border: '2px solid #fbbf24',
                transition: 'all 0.3s ease',
                position: 'relative',
                transform: 'scale(1.05)'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-0.75rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#fbbf24',
                  color: '#1f2937',
                  padding: '0.5rem 1rem',
                  borderRadius: '1rem',
                  fontSize: '0.875rem',
                  fontWeight: '700'
                }}>
                  POPULAR
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: '1rem'
                }}>
                  Pro
                </h4>
                <div style={{
                  fontSize: '3rem',
                  fontWeight: '900',
                  color: '#fbbf24',
                  marginBottom: '1rem'
                }}>
                  $9.99
                  <span style={{
                    fontSize: '1rem',
                    color: 'rgba(255, 255, 255, 0.8)'
                  }}>
                    /month
                  </span>
                </div>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  marginBottom: '2rem'
                }}>
                  Unlimited access to premium PDFs and exclusive content
                </p>
                <Link href="/login">
                  <button style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: 'none',
                    backgroundColor: '#fbbf24',
                    color: '#1f2937',
                    borderRadius: '0.75rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(251, 191, 36, 0.4)'
                  }}>
                    Upgrade Now
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}