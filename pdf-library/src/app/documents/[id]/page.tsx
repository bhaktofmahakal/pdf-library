'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Download, FileText, ArrowLeft, Crown } from 'lucide-react'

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

export default function DocumentPage() {
  const [document, setDocument] = useState<Document | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const params = useParams()
  const documentId = params.id as string

  useEffect(() => {
    checkUser()
    fetchDocument()
  }, [documentId])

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

  const fetchDocument = async () => {
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('id', documentId)
        .single()

      if (error) throw error
      setDocument(data)
    } catch (error) {
      console.error('Error fetching document:', error)
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async () => {
    if (!user || !document) return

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

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  if (!document) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Document not found</h1>
          <Button onClick={() => router.push('/dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  const canAccess = document.access_level === 'free' || user?.subscription_status === 'active'

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Button 
        variant="outline" 
        onClick={() => router.push('/dashboard')}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <FileText className="w-12 h-12 text-primary" />
            <Badge variant={document.access_level === 'pro' ? 'default' : 'secondary'}>
              {document.access_level === 'pro' ? 'Pro' : 'Free'}
            </Badge>
          </div>
          <CardTitle className="text-2xl">{document.title}</CardTitle>
          <CardDescription className="text-lg">{document.category}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Document Details</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p><strong>Category:</strong> {document.category}</p>
              <p><strong>Access Level:</strong> {document.access_level}</p>
              <p><strong>Uploaded:</strong> {new Date(document.uploaded_at).toLocaleDateString()}</p>
            </div>
          </div>

          {!canAccess && (
            <Card className="border-primary">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Crown className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Pro Subscription Required</h3>
                  <p className="text-muted-foreground mb-4">
                    This document requires a Pro subscription to access. Upgrade now to unlock premium content.
                  </p>
                  <Button onClick={handleUpgrade}>
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade to Pro
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <Button 
            className="w-full" 
            size="lg"
            onClick={handleDownload}
            disabled={!canAccess}
          >
            <Download className="w-4 h-4 mr-2" />
            {canAccess ? 'Download PDF' : 'Pro Required'}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}