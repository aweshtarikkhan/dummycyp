-- Supabase Chat System Setup
-- Copy and paste this script into the Supabase SQL Editor and run it.

CREATE TABLE IF NOT EXISTS public.chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  sender_role TEXT CHECK (sender_role IN ('user', 'admin')),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS and Realtime
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
alter publication supabase_realtime add table public.chat_messages;

-- Chat Policies
-- Users can insert messages for themselves
CREATE POLICY "Users can insert own messages" ON public.chat_messages FOR INSERT WITH CHECK (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('super_admin', 'advisor'))
);

-- Users can view their own messages
CREATE POLICY "Users can view own messages" ON public.chat_messages FOR SELECT USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('super_admin', 'advisor'))
);
