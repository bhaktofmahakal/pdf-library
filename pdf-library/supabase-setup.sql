-- PDF Library Database Setup for Supabase
-- Run this in your Supabase SQL Editor

-- Create custom types
CREATE TYPE subscription_status AS ENUM ('free', 'active', 'canceled');
CREATE TYPE access_level AS ENUM ('free', 'pro');
CREATE TYPE log_status AS ENUM ('active', 'canceled', 'expired');

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscription_status subscription_status DEFAULT 'free',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Documents table
CREATE TABLE public.documents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  access_level access_level DEFAULT 'free',
  file_url TEXT NOT NULL,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Download logs table
CREATE TABLE public.download_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  document_id UUID REFERENCES public.documents(id) ON DELETE CASCADE,
  downloaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subscription logs table
CREATE TABLE public.subscription_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  status log_status NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.download_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscription_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for documents table
CREATE POLICY "Anyone can view free documents" ON public.documents
  FOR SELECT USING (access_level = 'free');

CREATE POLICY "Pro users can view pro documents" ON public.documents
  FOR SELECT USING (
    access_level = 'pro' AND 
    auth.uid() IN (
      SELECT id FROM public.users 
      WHERE subscription_status = 'active'
    )
  );

-- Admin policy for documents
CREATE POLICY "Admins can manage documents" ON public.documents
  FOR ALL USING (
    auth.uid() IN (
      SELECT id FROM public.users 
      WHERE email = 'utsavmishraa005@gmail.com'
    )
  );

-- RLS Policies for download_logs table
CREATE POLICY "Users can view own download logs" ON public.download_logs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own download logs" ON public.download_logs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all download logs" ON public.download_logs
  FOR SELECT USING (
    auth.uid() IN (
      SELECT id FROM public.users 
      WHERE email = 'utsavmishraa005@gmail.com'
    )
  );

-- RLS Policies for subscription_logs table
CREATE POLICY "Users can view own subscription logs" ON public.subscription_logs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can insert subscription logs" ON public.subscription_logs
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view all subscription logs" ON public.subscription_logs
  FOR SELECT USING (
    auth.uid() IN (
      SELECT id FROM public.users 
      WHERE email = 'utsavmishraa005@gmail.com'
    )
  );

-- Function to automatically create user profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Sample data for testing
INSERT INTO public.documents (title, category, access_level, file_url) VALUES
  ('Getting Started Guide', 'Documentation', 'free', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'),
  ('Advanced Techniques', 'Documentation', 'pro', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'),
  ('Best Practices', 'Guides', 'free', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'),
  ('Premium Templates', 'Templates', 'pro', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf');