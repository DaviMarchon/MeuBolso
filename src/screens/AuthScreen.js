import React, { useState } from 'react';
import { Text, View, Pressable } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { Button, Field, FormPage, ErrorText, s, colors } from '../components/ui';
export default function AuthScreen({ navigation, route }) {
  const register = route.name === 'Cadastro';
  const { signIn, signUp } = useAuth();
  const [email,setEmail]=useState(''), [password,setPassword]=useState(''), [error,setError]=useState(''), [notice,setNotice]=useState(''), [busy,setBusy]=useState(false);
  async function submit() {
    setError(''); setNotice('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Informe um e-mail válido.');
    if (!password || (register && password.length<8)) return setError(register?'Use uma senha com pelo menos 8 caracteres.':'Informe sua senha.');
    setBusy(true);
    try { if (register) { const data=await signUp(email.trim(),password); if (!data.session) setNotice('Confira seu e-mail para confirmar o cadastro e depois entre.'); } else await signIn(email.trim(),password); }
    catch(e) { setError(e.code==='invalid_credentials'?'E-mail ou senha inválidos.':e.code==='email_not_confirmed'?'Confirme seu e-mail antes de entrar.':'Não foi possível '+(register?'cadastrar':'entrar')+'. Verifique os dados e a conexão.'); }
    finally { setBusy(false); }
  }
  return <FormPage><View style={{gap:8,marginBottom:16}}><Text style={{fontSize:18,fontWeight:'800',color:colors.green}}>MEUBOLSO • FINANÇAS PESSOAIS</Text><Text style={s.title}>{register?'Crie sua conta':'Seu dinheiro, mais claro.'}</Text><Text style={s.subtitle}>{register?'Comece a organizar suas finanças.':'Entre para acompanhar receitas e despesas.'}</Text></View><Field label="E-mail" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" editable={!busy}/><Field label="Senha" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" editable={!busy}/><ErrorText message={error}/>{!!notice&&<Text style={s.subtitle}>{notice}</Text>}<Button title={register?'Cadastrar':'Entrar'} busy={busy} onPress={submit}/><Pressable disabled={busy} onPress={()=>register?navigation.goBack():navigation.navigate('Cadastro')}><Text style={s.link}>{register?'Voltar ao login':'Criar uma conta'}</Text></Pressable></FormPage>;
}
