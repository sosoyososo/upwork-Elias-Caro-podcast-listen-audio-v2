import { createClient } from '@supabase/supabase-js';


// Initialize Supabase client
// Using direct values from project configuration
const supabaseUrl = 'https://qohwenhkxbzidavramqh.supabase.co';
const supabaseKey = 'sb_publishable_BAKtbObdduOgaBYsZBIy3w_U39GUzwG';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };