-- Create form_submissions table to store contact form responses
CREATE TABLE IF NOT EXISTS public.form_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  phone TEXT,
  service TEXT,
  message TEXT,
  contact_method TEXT DEFAULT 'email',
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (for form submissions)
CREATE POLICY "Allow public insert" ON public.form_submissions 
  FOR INSERT 
  WITH CHECK (true);

-- Only authenticated users can view submissions (for admin dashboard)
CREATE POLICY "Allow authenticated users to view" ON public.form_submissions 
  FOR SELECT 
  USING (auth.role() = 'authenticated');

-- Only authenticated users can update (for status changes)
CREATE POLICY "Allow authenticated users to update" ON public.form_submissions 
  FOR UPDATE 
  USING (auth.role() = 'authenticated');

-- Only authenticated users can delete
CREATE POLICY "Allow authenticated users to delete" ON public.form_submissions 
  FOR DELETE 
  USING (auth.role() = 'authenticated');

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_form_submissions_created_at ON public.form_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_form_submissions_status ON public.form_submissions(status);
