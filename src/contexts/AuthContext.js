import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { supabase } from '../services/supabase';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    let changed = false;
    setLoading(true); setError('');
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, next) => {
      if (active) { changed = true; setSession(next); }
    });
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setError('Não foi possível restaurar a sessão.');
      else if (!changed) setSession(data.session);
    }).catch(() => { if (active) setError('Falha ao restaurar a sessão.'); }).finally(() => { if (active) setLoading(false); });
    const refresh = state => state === 'active' ? supabase.auth.startAutoRefresh() : supabase.auth.stopAutoRefresh();
    refresh(AppState.currentState);
    const listener = AppState.addEventListener('change', refresh);
    return () => { active = false; subscription.unsubscribe(); listener.remove(); supabase.auth.stopAutoRefresh(); };
  }, [attempt]);
  const signIn = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password }); if (error) throw error;
  };
  const signUp = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({ email, password }); if (error) throw error; return data;
  };
  const signOut = async () => { const { error } = await supabase.auth.signOut({ scope: 'local' }); if (error) throw error; };
  return <AuthContext.Provider value={{ session, loading, error, retry: () => setAttempt(x => x+1), signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
