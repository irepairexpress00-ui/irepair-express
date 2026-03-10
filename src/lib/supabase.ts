import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://zwyvrsxdmoxnwnzrzcpc.supabase.co"

const supabaseKey = "PUT_ANON_KEY_HERE"

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)
