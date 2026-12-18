import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// null without your own project: the app then runs as a demo without sign in
const isConfigured = supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('your-project-id')

export const supabase = isConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null
