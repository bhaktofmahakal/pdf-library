# 📚 PDF Library Platform

A modern, full-stack PDF library platform with **Free** and **Pro** subscription tiers, built with Next.js 15, Supabase, and Stripe.

## 🌟 Features

### 🔐 **Authentication & Authorization**
- User registration and login via Supabase Auth
- Role-based access control (Free, Pro, Admin)
- Row Level Security (RLS) for data protection
- Secure session management

### 📄 **PDF Management**
- Browse PDFs by categories
- Free tier: Access to free PDFs only
- Pro tier: Access to both free and premium PDFs
- Admin: Upload PDFs with metadata (title, category, access level)
- Download tracking and analytics

### 💳 **Payment Integration**
- Stripe Checkout for Pro subscriptions
- Webhook integration for real-time status updates
- Subscription lifecycle management
- Test mode ready with test cards

### 📧 **PDF Request System**
- Users can request missing PDFs
- SMTP integration sends requests to admin email
- Private request handling

### 📊 **Admin Dashboard**
- Upload new PDFs with metadata
- View download statistics
- Monitor subscription logs
- Manage user access levels

### 🎨 **Modern UI/UX**
- Beautiful gradient backgrounds with animations
- Responsive design for all devices
- Professional styling with shadcn/ui
- Smooth hover effects and transitions
- Glass-morphism design elements

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- Stripe account
- Gmail account (for SMTP)

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd pdf-library
npm install
```

### 2. Environment Setup
```bash
# Copy environment template
cp .env.example .env.local

# Fill in your credentials (see Configuration section below)
```

### 3. Database Setup
```bash
# Run the SQL script in your Supabase SQL editor
# File: supabase-setup.sql
```

### 4. Start Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

## ⚙️ Configuration

### 🗄️ **Supabase Setup**

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings → API to get your keys
3. Run the SQL script from `supabase-setup.sql` in SQL Editor
4. Update `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 💳 **Stripe Setup**

1. Create account at [stripe.com](https://stripe.com)
2. Get your API keys from Dashboard → Developers → API keys
3. Update `.env.local`:
```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

4. **Webhook Setup** (Required for payments):
```bash
# Install Stripe CLI
# Download from: https://github.com/stripe/stripe-cli/releases

# Login to Stripe
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/stripe/webhook

# Copy the webhook secret from output and add to .env.local:
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 📧 **SMTP Setup (Gmail)**

1. Enable 2-factor authentication on Gmail
2. Generate App Password: Account → Security → App passwords
3. Update `.env.local`:
```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_16_character_app_password
ADMIN_EMAIL=admin@yourdomain.com
```

## 🧪 Testing Guide

### **1. Authentication Flow**
```bash
# Test user registration
1. Go to http://localhost:3000
2. Click "Get Started" or "Sign In"
3. Create new account with email/password
4. Verify redirect to dashboard
```

### **2. Free User Experience**
```bash
# Test free tier access
1. Login as regular user
2. Browse available PDFs
3. Verify only "Free" PDFs are downloadable
4. Try accessing Pro PDF (should be blocked)
```

### **3. Payment Flow**
```bash
# Test Stripe integration
1. Click "Upgrade Now" in dashboard
2. Use test card: 4242 4242 4242 4242
3. Complete payment flow
4. Verify user status updates to "Pro"
5. Check Pro PDFs become accessible
```

### **4. Admin Functions**
```bash
# Test admin access (update ADMIN_EMAIL in .env.local)
1. Login with admin email 
2. Access admin panel
3. Upload test PDF with metadata
4. Verify PDF appears in dashboard
5. Check download logs
```

### **5. PDF Request System**
```bash
# Test request functionality
1. Click "Request PDF" in dashboard
2. Fill out request form
3. Submit request
4. Check admin email for request notification
```

## 📁 Project Structure

```
pdf-library/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Homepage
│   │   ├── dashboard/page.tsx       # User dashboard
│   │   ├── admin/page.tsx          # Admin panel
│   │   ├── login/page.tsx          # Authentication
│   │   ├── documents/[id]/page.tsx # Document viewer
│   │   └── api/
│   │       ├── stripe/
│   │       │   ├── checkout/route.ts    # Stripe checkout
│   │       │   └── webhook/route.ts     # Stripe webhooks
│   │       └── request/route.ts         # PDF requests
│   ├── components/
│   │   ├── ui/                     # shadcn/ui components
│   │   └── RequestForm.tsx         # PDF request form
│   └── lib/
│       ├── supabase.ts            # Supabase client
│       └── utils.ts               # Utilities
├── .env.example                   # Environment template
├── .gitignore                     # Git ignore rules
├── supabase-setup.sql            # Database schema
└── README.md                     # This file
```

## 🗃️ Database Schema

### **users**
- `id` (uuid, PK)
- `email` (text, unique)
- `subscription_status` (enum: free, active, canceled)
- `created_at` (timestamp)

### **documents**
- `id` (uuid, PK)
- `title` (text)
- `category` (text)
- `access_level` (enum: free, pro)
- `file_url` (text)
- `uploaded_at` (timestamp)

### **download_logs**
- `id` (uuid, PK)
- `user_id` (FK → users)
- `document_id` (FK → documents)
- `downloaded_at` (timestamp)

### **subscription_logs**
- `id` (uuid, PK)
- `user_id` (FK → users)
- `status` (enum: active, canceled, expired)
- `updated_at` (timestamp)

## 🔒 Security Features

### **Row Level Security (RLS)**
- Free users: Can only access free PDFs
- Pro users: Can access free + pro PDFs
- Admin users: Full access to all resources
- Automatic policy enforcement

### **Access Control**
- JWT-based authentication
- Server-side session validation
- Protected API routes
- Secure file access

## 🚀 Deployment

### **Vercel Deployment**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
# Update NEXT_PUBLIC_SITE_URL to your domain
```

### **Environment Variables for Production**
```bash
# Update these for production:
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
STRIPE_WEBHOOK_SECRET=whsec_live_webhook_secret
# Use production Stripe keys
# Use production Supabase project
```

## 🧪 Test Credentials

### **Stripe Test Cards**
- Success: `4242 4242 4242 4242`
- Declined: `4000 0000 0000 0002`
- Requires 3D Secure: `4000 0025 0000 3155`

### **Admin Access**
- Update `ADMIN_EMAIL` in `.env.local` with your email
- Login with that email to access admin panel

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

## 📋 Features Checklist

- ✅ User authentication (Supabase Auth)
- ✅ Free/Pro tier access control
- ✅ PDF upload and management
- ✅ Stripe payment integration
- ✅ Webhook handling for subscriptions
- ✅ PDF request system with SMTP
- ✅ Admin dashboard
- ✅ Download tracking
- ✅ Subscription logging
- ✅ Row Level Security (RLS)
- ✅ Responsive design
- ✅ Modern UI with animations
- ✅ TypeScript support
- ✅ Production ready

## 🐛 Troubleshooting

### **Common Issues**

**Stripe webhook not working:**
```bash
# Ensure Stripe CLI is running
stripe listen --forward-to localhost:3000/api/stripe/webhook

# Check webhook secret in .env.local
```

**Supabase connection issues:**
```bash
# Verify environment variables
# Check Supabase project status
# Ensure RLS policies are enabled
```

**SMTP not sending emails:**
```bash
# Verify Gmail app password
# Check SMTP credentials
# Ensure 2FA is enabled on Gmail
```

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Verify environment variables
3. Check browser console for errors
4. Ensure all services (Supabase, Stripe) are properly configured

## 📄 License

MIT License - feel free to use this project for learning and development.

---

**Built with ❤️ using Next.js, Supabase, and Stripe**