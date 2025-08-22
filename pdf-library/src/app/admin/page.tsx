'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

import { Upload, FileText, Users, Download, LogOut } from 'lucide-react'

interface Document {
  id: string
  title: string
  category: string
  access_level: 'free' | 'pro'
  file_url: string
  uploaded_at: string
  download_count?: number
}

interface DownloadLog {
  id: string
  user_id: string
  document_id: string
  downloaded_at: string
  users: { email: string }
  documents: { title: string }
}

interface SubscriptionLog {
  id: string
  user_id: string
  status: string
  updated_at: string
  users: { email: string }
}

export default function AdminPage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [downloadLogs, setDownloadLogs] = useState<DownloadLog[]>([])
  const [subscriptionLogs, setSubscriptionLogs] = useState<SubscriptionLog[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  
  // Upload form state
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [accessLevel, setAccessLevel] = useState<'free' | 'pro'>('free')
  const [fileUrl, setFileUrl] = useState('')
  const [activeTab, setActiveTab] = useState('upload')
  
  const router = useRouter()

  useEffect(() => {
    checkAdminAccess()
    fetchData()
  }, [])

  const checkAdminAccess = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }
    
    // Check if user is admin
    const { data: userData } = await supabase
      .from('users')
      .select('email')
      .eq('id', user.id)
      .single()
    
    if (!userData || userData.email !== 'utsavmishraa005@gmail.com') {
      alert('Access denied. Admin privileges required.')
      router.push('/dashboard')
      return
    }
    
    setLoading(false)
  }

  const fetchData = async () => {
    try {
      // Fetch documents with download counts
      const { data: docs } = await supabase
        .from('documents')
        .select(`
          *,
          download_logs(count)
        `)
        .order('uploaded_at', { ascending: false })

      // Fetch download logs
      const { data: downloads } = await supabase
        .from('download_logs')
        .select(`
          *,
          users(email),
          documents(title)
        `)
        .order('downloaded_at', { ascending: false })
        .limit(50)

      // Fetch subscription logs
      const { data: subscriptions } = await supabase
        .from('subscription_logs')
        .select(`
          *,
          users(email)
        `)
        .order('updated_at', { ascending: false })
        .limit(50)

      setDocuments(docs || [])
      setDownloadLogs(downloads || [])
      setSubscriptionLogs(subscriptions || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)

    try {
      const { error } = await supabase
        .from('documents')
        .insert({
          title,
          category,
          access_level: accessLevel,
          file_url: fileUrl
        })

      if (error) throw error

      // Reset form
      setTitle('')
      setCategory('')
      setAccessLevel('free')
      setFileUrl('')
      
      // Refresh data
      fetchData()
      
      alert('Document uploaded successfully!')
    } catch (error: any) {
      alert('Error uploading document: ' + error.message)
    } finally {
      setUploading(false)
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(to bottom right, #eff6ff, #e0e7ff)',
        padding: '2rem 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ 
          textAlign: 'center',
          fontSize: '1.125rem',
          color: '#374151'
        }}>
          Loading admin dashboard...
        </div>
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
              Admin Dashboard
            </h1>
            <p style={{ 
              color: '#6b7280', 
              fontSize: '0.875rem' 
            }}>
              Manage PDFs, users, and analytics
            </p>
          </div>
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

        {/* Tab Navigation */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ 
            display: 'flex', 
            gap: '0.5rem', 
            flexWrap: 'wrap',
            backgroundColor: 'white',
            padding: '0.5rem',
            borderRadius: '0.5rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
          }}>
            {[
              { id: 'upload', label: 'Upload PDF' },
              { id: 'documents', label: 'Documents' },
              { id: 'downloads', label: 'Download Logs' },
              { id: 'subscriptions', label: 'Subscriptions' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '0.5rem 1rem',
                  border: 'none',
                  backgroundColor: activeTab === tab.id ? '#3b82f6' : 'transparent',
                  color: activeTab === tab.id ? 'white' : '#374151',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Upload Tab */}
        {activeTab === 'upload' && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb'
          }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
              <h2 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '600',
                color: '#111827',
                marginBottom: '0.25rem'
              }}>
                Upload New PDF
              </h2>
              <p style={{ 
                fontSize: '0.875rem', 
                color: '#6b7280' 
              }}>
                Add a new PDF to the library
              </p>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <form onSubmit={handleUpload} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="access-level">Access Level</Label>
                  <Select value={accessLevel} onValueChange={(value: 'free' | 'pro') => setAccessLevel(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="free">Free</SelectItem>
                      <SelectItem value="pro">Pro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="file-url">File URL</Label>
                  <Input
                    id="file-url"
                    type="url"
                    value={fileUrl}
                    onChange={(e) => setFileUrl(e.target.value)}

                    required
                  />
                </div>
                
                <Button type="submit" disabled={uploading}>
                  <Upload className="w-4 h-4 mr-2" />
                  {uploading ? 'Uploading...' : 'Upload PDF'}
                </Button>
              </form>
            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <Card>
            <CardHeader>
              <CardTitle>Document Library</CardTitle>
              <CardDescription>Manage uploaded documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documents.map(doc => (
                  <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <FileText className="w-8 h-8 text-primary" />
                      <div>
                        <h3 className="font-semibold">{doc.title}</h3>
                        <p className="text-sm text-muted-foreground">{doc.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={doc.access_level === 'pro' ? 'default' : 'secondary'}>
                        {doc.access_level}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {doc.download_count || 0} downloads
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Download Logs Tab */}
        {activeTab === 'downloads' && (
          <Card>
            <CardHeader>
              <CardTitle>Download Logs</CardTitle>
              <CardDescription>Recent download activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {downloadLogs.map(log => (
                  <div key={log.id} className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center gap-3">
                      <Download className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{log.documents?.title}</p>
                        <p className="text-sm text-muted-foreground">{log.users?.email}</p>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {new Date(log.downloaded_at).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Subscriptions Tab */}
        {activeTab === 'subscriptions' && (
          <Card>
            <CardHeader>
              <CardTitle>Subscription Logs</CardTitle>
              <CardDescription>User subscription changes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {subscriptionLogs.map(log => (
                  <div key={log.id} className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center gap-3">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{log.users?.email}</p>
                        <p className="text-sm text-muted-foreground">Status: {log.status}</p>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {new Date(log.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}