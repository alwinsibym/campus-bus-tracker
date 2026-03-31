import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://orvbsvgupkonqrgweqop.supabase.co';
const supabaseAnonKey = 'sb_publishable_R6wDM7aFdOe2I7LJR9MKGA_TNDY-iFY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
