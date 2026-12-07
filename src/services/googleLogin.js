import Constants from 'expo-constants';
import { Platform } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { completeGoogleLogin, redirectTo } from '../utils/googleCallback';
import { supabase } from './supabase';

export class GoogleLoginError extends Error {}

export async function signInWithGoogle() {
  if (Constants.executionEnvironment === 'storeClient') {
    throw new GoogleLoginError('Para entrar com Google, abra o MeuBolso instalado no celular. No Expo Go, entre por e-mail.');
  }
  if (Platform.OS !== 'android') {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo, skipBrowserRedirect: true, queryParams: { prompt: 'select_account' } },
    });
    if (error || !data?.url) throw new GoogleLoginError('Falha ao iniciar o login com Google.');
    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
    return completeGoogleLogin(result, code => supabase.auth.exchangeCodeForSession(code));
  }

  const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID?.trim();
  if (!webClientId?.endsWith('.apps.googleusercontent.com')) {
    throw new GoogleLoginError('Esta versão do MeuBolso precisa do ID do cliente Web do Google. Confira o ambiente preview e gere o APK novamente.');
  }

  // Carregar o módulo aqui permite usar login por e-mail no Expo Go.
  const { GoogleSignin, statusCodes } = require('@react-native-google-signin/google-signin');
  let result;
  try {
    GoogleSignin.configure({ webClientId });
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    if (GoogleSignin.hasPreviousSignIn()) await GoogleSignin.signOut();
    result = await GoogleSignin.signIn();
  } catch (error) {
    if (error.code === statusCodes.SIGN_IN_CANCELLED) return false;
    if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      throw new GoogleLoginError('Atualize o Google Play Services no celular e tente novamente.');
    }
    if (String(error.code) === '10' || error.message?.includes('DEVELOPER_ERROR')) {
      throw new GoogleLoginError('O Google recusou a configuração deste APK. Confira o pacote Android, o SHA-1 e o cliente Web.');
    }
    throw new GoogleLoginError('O seletor de contas do Google não concluiu a entrada. Confira a conexão e tente novamente.');
  }

  if (result.type === 'cancelled') return false;
  const token = result.data?.idToken;
  if (!token) throw new GoogleLoginError('O Google não enviou o token de identidade. Confira o cliente Web usado na build.');

  const { data, error } = await supabase.auth.signInWithIdToken({ provider: 'google', token });
  if (error || !data?.session) {
    throw new GoogleLoginError('O Supabase não confirmou a sessão. Confira a conexão e se o provedor Google aceita o mesmo ID Web usado pelo APK.');
  }
  return true;
}
