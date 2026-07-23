// Supabase client initialization.
// Values come from environment variables — see .env.example for what's required.
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase environment variables are missing. Copy .env.example to .env and fill in your project URL and anon key.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Storage bucket used for product images — must match the bucket name created in Supabase Storage.
export const PRODUCT_IMAGES_BUCKET = 'product-images'
