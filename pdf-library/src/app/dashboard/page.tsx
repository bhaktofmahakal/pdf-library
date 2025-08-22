'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Download, FileText, Crown, LogOut, MessageSquare } from 'lucide-react'
import RequestForm from '@/components/RequestForm'

interface Document {
  id: string
  title: string
  category: string
  access_level: 'free' | 'pro'
  file_url: string
  uploaded_at: string
}

interface User {
  id: string
  email: string
  subscription_status: 'free' | 'active' | 'canceled'
}

export default function DashboardPage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [showRequestForm, setShowRequestForm] = useState(false)
  const router = useRouter()

  useEffect(() => {
    checkUser()
    fetchDocuments()
  }, [])

  const checkUser = async () => {
    const { data: { user: authUser } } = await supabase.auth.getUser()
    if (!authUser) {
      router.push('/login')
      return
    }

    // Fetch user subscription status
    const { data: userData } = await supabase
      .from('users')
      .select('*')
      .eq('id', authUser.id)
      .single()

    if (userData) {
      setUser(userData)
    }
  }

  const fetchDocuments = async () => {
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .order('uploaded_at', { ascending: false })

      if (error) throw error
      setDocuments(data || [])
    } catch (error) {
      console.error('Error fetching documents:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async (document: Document) => {
    if (!user) return

    // Check access permissions
    if (document.access_level === 'pro' && user.subscription_status !== 'active') {
      alert('This is a Pro document. Please upgrade your subscription to access it.')
      return
    }

    try {
      // Log the download
      await supabase
        .from('download_logs')
        .insert({
          user_id: user.id,
          document_id: document.id
        })

      // Trigger download
      window.open(document.file_url, '_blank')
    } catch (error) {
      console.error('Error logging download:', error)
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const handleUpgrade = async () => {
    if (!user) return

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId: user.id }),
      })

      const { sessionId } = await response.json()
      
      // Redirect to Stripe Checkout
      const stripe = (window as any).Stripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
      await stripe.redirectToCheckout({ sessionId })
    } catch (error) {
      console.error('Error creating checkout session:', error)
      alert('Failed to start checkout process')
    }
  }

  const filteredDocuments = documents.filter(doc => {
    if (selectedCategory === 'all') return true
    return doc.category === selectedCategory
  }).filter(doc => {
    // Filter based on user subscription
    if (!user) return false
    if (doc.access_level === 'free') return true
    return user.subscription_status === 'active'
  })

  const categories = ['all', ...Array.from(new Set(documents.map(doc => doc.category)))]

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom right, #eff6ff, #e0e7ff)',
      padding: '2rem 1rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h1 style={{ 
              fontSize: '1.875rem', 
              fontWeight: '700', 
              color: '#111827',
              marginBottom: '0.5rem'
            }}>
              PDF Library Dashboard
            </h1>
            <p style={{ 
              color: '#6b7280', 
              fontSize: '0.875rem' 
            }}>
              Welcome back, {user?.email}
            </p>
          </div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '1rem',
            flexWrap: 'wrap'
          }}>
            <span style={{
              padding: '0.25rem 0.75rem',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: '500',
              backgroundColor: user?.subscription_status === 'active' ? '#3b82f6' : '#e5e7eb',
              color: user?.subscription_status === 'active' ? 'white' : '#374151',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}>
              {user?.subscription_status === 'active' && (
                <Crown style={{ width: '1rem', height: '1rem' }} />
              )}
              {user?.subscription_status === 'active' ? 'Pro' : 'Free'}
            </span>
            <button 
              onClick={handleSignOut}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid #d1d5db',
                backgroundColor: 'white',
                color: '#374151',
                borderRadius: '0.375rem',
                fontSize: '0.875rem',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <LogOut style={{ width: '1rem', height: '1rem' }} />
              Sign Out
            </button>
          </div>
        </div>

        {/* Upgrade Banner for Free Users */}
        {user?.subscription_status !== 'active' && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: '2px solid #3b82f6',
            padding: '1.5rem',
            marginBottom: '2rem'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div>
                <h3 style={{ 
                  fontWeight: '600', 
                  fontSize: '1.125rem',
                  color: '#111827',
                  marginBottom: '0.25rem'
                }}>
                  Upgrade to Pro
                </h3>
                <p style={{ 
                  fontSize: '0.875rem', 
                  color: '#6b7280' 
                }}>
                  Get access to premium PDFs and exclusive content
                </p>
              </div>
              <button 
                onClick={handleUpgrade}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Crown style={{ width: '1rem', height: '1rem' }} />
                Upgrade Now
              </button>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ 
          marginBottom: '1.5rem', 
          display: 'flex', 
          gap: '1rem', 
          flexWrap: 'wrap',
          alignItems: 'center'
        }}>
          <div style={{ 
            display: 'flex', 
            gap: '0.5rem', 
            flexWrap: 'wrap' 
          }}>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '0.75rem 1.25rem',
                  border: selectedCategory === category ? '2px solid #3b82f6' : '2px solid #e5e7eb',
                  backgroundColor: selectedCategory === category ? '#3b82f6' : 'white',
                  color: selectedCategory === category ? 'white' : '#374151',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: selectedCategory === category 
                    ? '0 4px 12px rgba(59, 130, 246, 0.3)' 
                    : '0 2px 4px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.2s ease',
                  transform: selectedCategory === category ? 'translateY(-1px)' : 'translateY(0)'
                }}
                onMouseEnter={(e) => {
                  if (selectedCategory !== category) {
                    const target = e.target as HTMLButtonElement;
                    target.style.backgroundColor = '#f3f4f6';
                    target.style.borderColor = '#d1d5db';
                    target.style.transform = 'translateY(-1px)';
                    target.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== category) {
                    const target = e.target as HTMLButtonElement;
                    target.style.backgroundColor = 'white';
                    target.style.borderColor = '#e5e7eb';
                    target.style.transform = 'translateY(0)';
                    target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
                  }
                }}
              >
                {category === 'all' ? 'All Categories' : category}
              </button>
            ))}
          </div>
          <button 
            onClick={() => setShowRequestForm(!showRequestForm)}
            style={{
              padding: '0.75rem 1.25rem',
              border: '2px solid #10b981',
              backgroundColor: showRequestForm ? '#10b981' : 'white',
              color: showRequestForm ? 'white' : '#10b981',
              borderRadius: '0.5rem',
              fontSize: '0.875rem',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: showRequestForm 
                ? '0 4px 12px rgba(16, 185, 129, 0.3)' 
                : '0 2px 4px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.2s ease',
              transform: showRequestForm ? 'translateY(-1px)' : 'translateY(0)'
            }}
            onMouseEnter={(e) => {
              if (!showRequestForm) {
                const target = e.target as HTMLButtonElement;
                target.style.backgroundColor = '#ecfdf5';
                target.style.transform = 'translateY(-1px)';
                target.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
              }
            }}
            onMouseLeave={(e) => {
              if (!showRequestForm) {
                const target = e.target as HTMLButtonElement;
                target.style.backgroundColor = 'white';
                target.style.transform = 'translateY(0)';
                target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
              }
            }}
          >
            <MessageSquare style={{ width: '1rem', height: '1rem' }} />
            Request PDF
          </button>
        </div>

        {/* Request Form */}
        {showRequestForm && user && (
          <div style={{ marginBottom: '2rem' }}>
            <RequestForm userEmail={user.email} />
          </div>
        )}

        {/* Documents Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredDocuments.map(document => (
            <div 
              key={document.id} 
              style={{
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e5e7eb',
                padding: '1.5rem',
                transition: 'box-shadow 0.2s'
              }}
            >
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  justifyContent: 'space-between',
                  marginBottom: '1rem'
                }}>
                  <FileText style={{ 
                    width: '2rem', 
                    height: '2rem', 
                    color: '#3b82f6' 
                  }} />
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: '500',
                    backgroundColor: document.access_level === 'pro' ? '#3b82f6' : '#e5e7eb',
                    color: document.access_level === 'pro' ? 'white' : '#374151'
                  }}>
                    {document.access_level === 'pro' ? 'Pro' : 'Free'}
                  </span>
                </div>
                <h3 style={{ 
                  fontSize: '1.125rem', 
                  fontWeight: '600',
                  color: '#111827',
                  marginBottom: '0.5rem'
                }}>
                  {document.title}
                </h3>
                <p style={{ 
                  fontSize: '0.875rem', 
                  color: '#6b7280' 
                }}>
                  {document.category}
                </p>
              </div>
              <button 
                onClick={() => handleDownload(document)}
                disabled={document.access_level === 'pro' && user?.subscription_status !== 'active'}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  backgroundColor: (document.access_level === 'pro' && user?.subscription_status !== 'active') 
                    ? '#9ca3af' : '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  cursor: (document.access_level === 'pro' && user?.subscription_status !== 'active') 
                    ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                <Download style={{ width: '1rem', height: '1rem' }} />
                {document.access_level === 'pro' && user?.subscription_status !== 'active' 
                  ? 'Pro Required' 
                  : 'Download PDF'
                }
              </button>
            </div>
          ))}
        </div>

        {filteredDocuments.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem 1rem',
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
          }}>
            <FileText style={{ 
              width: '3rem', 
              height: '3rem', 
              color: '#9ca3af',
              margin: '0 auto 1rem auto'
            }} />
            <h3 style={{ 
              fontSize: '1.125rem', 
              fontWeight: '600',
              color: '#111827',
              marginBottom: '0.5rem'
            }}>
              No documents found
            </h3>
            <p style={{ 
              color: '#6b7280',
              fontSize: '0.875rem'
            }}>
              {selectedCategory === 'all' 
                ? 'No documents are available yet.' 
                : `No documents found in the "${selectedCategory}" category.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}