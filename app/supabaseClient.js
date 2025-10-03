import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  "https://kbqvffzopeuyqgpvmwrt.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImticXZmZnpvcGV1eXFncHZtd3J0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk1MjIyODcsImV4cCI6MjA3NTA5ODI4N30.V-r5jXNNBF6Ut2-oV16SPiUMwRMLcwI-sdft-R4VFxU"
)

export default supabase