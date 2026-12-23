
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const hasSupabaseConfig = Boolean(url && key);

console.log('SUPABASE URL FOUND:', Boolean(url));
console.log('SUPABASE KEY FOUND:', Boolean(key));

export const supabase = hasSupabaseConfig
  ? createClient(url as string, key as string)
  : null;
