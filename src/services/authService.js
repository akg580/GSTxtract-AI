<<<<<<< HEAD
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL?.trim();
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY?.trim();

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase configuration. Please check your .env file:');
  console.error('- REACT_APP_SUPABASE_URL:', supabaseUrl ? '✓ Set' : '✗ Missing');
  console.error('- REACT_APP_SUPABASE_ANON_KEY:', supabaseAnonKey ? '✓ Set' : '✗ Missing');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

class AuthService {
  async signUp(email, password, fullName) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName
        }
      }
    });

=======
// src/services/authService.js
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL?.trim();
const SUPABASE_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

let _client = null;
function getClient() {
  if (!isSupabaseConfigured) return null;
  if (!_client) _client = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  return _client;
}

const _notConfigured = () => Promise.reject(new Error('Supabase is not configured. Add REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY to your .env file.'));

export const supabase = new Proxy({}, {
  get(_, prop) {
    const client = getClient();
    if (!client) {
      if (prop === 'auth') return {
        getUser: async () => ({ data: { user: null } }),
        signUp: _notConfigured,
        signInWithPassword: _notConfigured,
        signOut: async () => ({}),
        onAuthStateChange: (cb) => { setTimeout(() => cb('SIGNED_OUT', null), 0); return { data: { subscription: { unsubscribe: () => {} } } }; },
        resetPasswordForEmail: _notConfigured,
      };
      return _notConfigured;
    }
    return client[prop];
  },
});

class AuthService {
  get isConfigured() { return isSupabaseConfigured; }

  async signUp(email, password, fullName) {
    if (!this.isConfigured) throw new Error('Authentication not configured. Set up Supabase first.');
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
>>>>>>> 0ee8af4 (changes done)
    if (error) throw error;
    return data;
  }

  async signIn(email, password) {
<<<<<<< HEAD
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

=======
    if (!this.isConfigured) throw new Error('Authentication not configured. Set up Supabase first.');
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
>>>>>>> 0ee8af4 (changes done)
    if (error) throw error;
    return data;
  }

  async signOut() {
<<<<<<< HEAD
=======
    if (!this.isConfigured) return;
>>>>>>> 0ee8af4 (changes done)
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  async getCurrentUser() {
<<<<<<< HEAD
=======
    if (!this.isConfigured) return null;
>>>>>>> 0ee8af4 (changes done)
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  }

  async resetPassword(email) {
<<<<<<< HEAD
=======
    if (!this.isConfigured) throw new Error('Authentication not configured.');
>>>>>>> 0ee8af4 (changes done)
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw error;
  }

  onAuthStateChange(callback) {
<<<<<<< HEAD
=======
    if (!this.isConfigured) {
      setTimeout(() => callback('SIGNED_OUT', null), 0);
      return { data: { subscription: { unsubscribe: () => {} } } };
    }
>>>>>>> 0ee8af4 (changes done)
    return supabase.auth.onAuthStateChange(callback);
  }
}

const authService = new AuthService();
<<<<<<< HEAD
export default authService;
=======
export default authService;
>>>>>>> 0ee8af4 (changes done)
