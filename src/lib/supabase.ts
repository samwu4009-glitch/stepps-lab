import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
        auth: {
          autoRefreshToken: true,
          detectSessionInUrl: true,
          persistSession: true,
        },
      })
    : null;

export const supabaseConfigured = supabase !== null;

export function getAuthRedirectUrl() {
  const configuredUrl = import.meta.env.VITE_SUPABASE_REDIRECT_URL?.trim();
  return configuredUrl || `${window.location.origin}${import.meta.env.BASE_URL}`;
}
