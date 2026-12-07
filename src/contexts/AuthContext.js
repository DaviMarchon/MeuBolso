import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AppState, Linking } from 'react-native';
import { supabase } from '../services/supabase';
import { completeGoogleLogin, redirectTo } from '../utils/googleCallback';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const initialLinkHandled = useRef(false);
  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    let changed = false;
    setLoading(true); setError('');
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, next) => {
      if (active) { changed = true; setSession(next); }
    });
        async function restoreSession() {
      let handlingLoginLink = false;

      try {
        if (!initialLinkHandled.current) {
          const url = await Linking.getInitialURL();
          if (!active) return;

          initialLinkHandled.current = true;

          if (url && url.split(/[?#]/)[0] === redirectTo) {
            handlingLoginLink = true;

            const signedIn = await completeGoogleLogin(
              { type: 'success', url },
              code => supabase.auth.exchangeCodeForSession(code)
            );

            if (!signedIn) return;
            handlingLoginLink = false;
          }
        }

        const { data, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;

        if (active && !changed) setSession(data.session);
      } catch {
        if (active) {
          setError(
            handlingLoginLink
              ? 'O MeuBolso recebeu o retorno, mas não conseguiu concluir o login. Toque em Tentar novamente e entre outra vez.'
              : 'Não foi possível restaurar a sessão.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    restoreSession();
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
