import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://zwyvrsxdmoxnwnzrzcpc.supabase.co"

const supabaseKey = "sb_publishable_ycG4Ws53jq6VKGI1Ws6PYw_Msn590O1"

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)
