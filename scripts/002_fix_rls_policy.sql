-- Drop existing insert policy and recreate with proper anonymous access
DROP POLICY IF EXISTS "Allow public insert" ON public.form_submissions;

-- Allow anonymous users to insert (for public form submissions)
CREATE POLICY "Allow anonymous insert" ON public.form_submissions 
  FOR INSERT 
  TO anon
  WITH CHECK (true);

-- Also allow authenticated users to insert
CREATE POLICY "Allow authenticated insert" ON public.form_submissions 
  FOR INSERT 
  TO authenticated
  WITH CHECK (true);
