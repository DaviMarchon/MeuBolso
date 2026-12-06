import * as WebBrowser from 'expo-web-browser';
import { supabase } from './supabase';
import { completeGoogleLogin, redirectTo } from '../utils/googleCallback';

export async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      skipBrowserRedirect: true,
      queryParams: { prompt: 'select_account' },
    },
  });

  if (error || !data?.url) {
    throw new Error('Falha ao iniciar o login com Google.');
  }

  const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);

  return completeGoogleLogin(result, code =>
    supabase.auth.exchangeCodeForSession(code)
  );
}