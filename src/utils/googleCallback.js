const redirectTo = 'meubolso://auth/callback';

async function completeGoogleLogin(result, exchangeCode) {
  // O usuário fechou o navegador antes de concluir o login.
  if (result.type === 'cancel' || result.type === 'dismiss') {
    return false;
  }

  if (result.type !== 'success') {
    throw new Error('Falha ao retornar ao aplicativo.');
  }

  const url = new URL(result.url);
  const callbackAddress = url.href.split(/[?#]/)[0];

  if (callbackAddress !== redirectTo) {
    throw new Error('Retorno inesperado.');
  }

  if (url.searchParams.get('error') === 'access_denied') {
    return false;
  }

  const code = url.searchParams.get('code');

  if (url.searchParams.has('error') || !code) {
    throw new Error('Autorização inválida.');
  }

  const { data, error } = await exchangeCode(code);

  if (error || !data?.session) {
    throw new Error('Falha ao iniciar a sessão.');
  }

  return true;
}

module.exports = { redirectTo, completeGoogleLogin };