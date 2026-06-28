import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy-key';
  
  const isValidUrl = supabaseUrl.startsWith('http://') || supabaseUrl.startsWith('https://');
  const isConfigured = isValidUrl && supabaseAnonKey && supabaseUrl !== 'YOUR_SUPABASE_URL';

  return createBrowserClient(
    isConfigured ? supabaseUrl : 'https://dummy.supabase.co',
    isConfigured ? supabaseAnonKey : 'dummy-key'
  )
}
