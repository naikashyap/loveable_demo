-- Create storage bucket for story media
INSERT INTO storage.buckets (id, name, public)
VALUES ('story-media', 'story-media', true);

-- Create stories table
CREATE TABLE public.stories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  media_url text NOT NULL,
  media_type text NOT NULL, -- 'image' or 'video'
  caption text,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Enable RLS
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Anyone can view stories"
ON public.stories
FOR SELECT
USING (true);

CREATE POLICY "Authenticated users can create stories"
ON public.stories
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own stories"
ON public.stories
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own stories"
ON public.stories
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- Storage policies for story media
CREATE POLICY "Anyone can view story media"
ON storage.objects
FOR SELECT
USING (bucket_id = 'story-media');

CREATE POLICY "Authenticated users can upload story media"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'story-media' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own story media"
ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'story-media' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own story media"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'story-media' AND auth.uid()::text = (storage.foldername(name))[1]);