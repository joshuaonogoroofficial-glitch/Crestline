import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type QuoteRequestInsert = {
  request_type: 'quick_quote' | 'inspection';
  zip_code?: string;
  phone: string;
  service?: string;
  preferred_slot?: string;
};
