// client.js
// This file is converted from client.ts. Do not edit it directly.

import { createClient } from '@supabase/supabase-js';

// REMOVED: import type { Database } from './types';
// The type import is removed as it's TypeScript-specific.

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Import the supabase client like this:
// import { supabase } from "../integrations/supabase/client";

// Removed the generic type <Database>
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});