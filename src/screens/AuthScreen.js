import React, { useRef, useState } from 'react';
import {
  ActivityIndicator, Image, Keyboard, KeyboardAvoidingView, Platform, Pressable,
  ScrollView, StatusBar, StyleSheet, Text, TextInput, View, useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GoogleLoginError, signInWithGoogle } from '../services/googleLogin';
import { useAuth } from '../contexts/AuthContext';
import { Button, ErrorText } from '../components/ui';

const forest = '#103C32';
const lime = '#C9F297';
const paper = '#F7F8F4';
const ink = '#142A22';
const muted = '#53685F';

function WalletArt() {
  return <View accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
    pointerEvents="none" style={styles.art}>
    <View style={[styles.bankCard, styles.backCard]} />
    <View style={[styles.bankCard, styles.middleCard]} />
    <View style={styles.wallet}>
      <View style={styles.seam} />
      <View style={styles.clasp}><View style={styles.snap} /></View>
    </View>
  </View>;
}

export default function AuthScreen({ navigation, route }) {
  const register = route.name === 'Cadastro';
  const { signIn, signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [focus, setFocus] = useState('');
  const [pending, setPending] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const passwordInput = useRef(null);
  const { width, height } = useWindowDimensions();
  const busy = pending !== null;

  async function submit(method) {
    if (busy) return;
    setError('');
    setNotice('');
    const address = email.trim();
    if (method === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) return setError('Informe um e-mail válido.');
      if (!password) return setError('Informe sua senha.');
      if (register && password.length < 8) return setError('Use pelo menos 8 caracteres na senha.');
    }
    Keyboard.dismiss();
    setPending(method);
    try {
      if (method === 'google') {
        if (!await signInWithGoogle()) setNotice('Login com Google cancelado. Você pode tentar novamente.');
      } else if (register) {
        const data = await signUp(address, password);
        if (!data.session) setNotice('Confira seu e-mail para confirmar o cadastro e depois entre.');
      } else {
        await signIn(address, password);
      }
    } catch (e) {
      if (method === 'google' && e instanceof GoogleLoginError) setError(e.message);
      else if (e?.code === 'invalid_credentials') setError('E-mail ou senha inválidos.');
      else if (e?.code === 'email_not_confirmed') setError('Confirme seu e-mail antes de entrar.');
      else setError(method === 'google' ? 'Falha ao entrar com Google. Tente novamente.' :
        register ? 'Não foi possível criar sua conta. Confira os dados e a conexão.' :
          'Não foi possível entrar. Confira os dados e a conexão.');
    } finally {
      setPending(null);
    }
  }

  return <SafeAreaView style={styles.safe} edges={['top','left','right']}>
    <StatusBar barStyle="light-content" />
    <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
        <View style={[styles.hero, {minHeight:height < 660 ? 102 : 145}]}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}><View style={styles.markBar}/><View style={[styles.markBar,{height:17}]}/></View>
            <Text style={styles.brand}>MeuBolso</Text>
          </View>
          {width >= 335 && <WalletArt/>}
        </View>
        <SafeAreaView style={styles.sheet} edges={['bottom']}>
          <View style={styles.form}>
            <Text accessibilityRole="header" style={styles.heading}>{register ? 'Criar conta' : 'Entrar na conta'}</Text>
            <View style={styles.fields}>
              <Text style={styles.label}>E-mail</Text>
              <TextInput accessibilityLabel="E-mail" style={[styles.input, focus === 'email' && styles.focus]}
                editable={!busy} value={email} onChangeText={setEmail} keyboardType="email-address"
                autoCapitalize="none" autoCorrect={false} autoComplete="email" placeholder="voce@exemplo.com"
                placeholderTextColor={muted} onFocus={() => setFocus('email')} onBlur={() => setFocus('')}
                returnKeyType="next" onSubmitEditing={() => passwordInput.current?.focus()}/>
              <Text style={[styles.label, {marginTop:8}]}>Senha</Text>
              <View style={[styles.passwordRow, focus === 'password' && styles.focus]}>
                <TextInput ref={passwordInput} accessibilityLabel="Senha" style={styles.password}
                  value={password} onChangeText={setPassword} editable={!busy} secureTextEntry={!visible}
                  autoCapitalize="none" autoCorrect={false} autoComplete={register ? 'new-password' : 'current-password'}
                  placeholder={register ? 'Pelo menos 8 caracteres' : 'Sua senha'} placeholderTextColor={muted}
                  onFocus={() => setFocus('password')} onBlur={() => setFocus('')}
                  returnKeyType="done" onSubmitEditing={() => submit('email')}/>
                <Pressable accessibilityRole="button" accessibilityLabel={visible ? 'Ocultar senha' : 'Mostrar senha'}
                  disabled={busy} style={styles.toggle} onPress={() => setVisible(v => !v)}>
                  <Text style={styles.action}>{visible ? 'Ocultar' : 'Mostrar'}</Text>
                </Pressable>
              </View>
            </View>
            <ErrorText message={error}/>
            {!!notice && <Text accessibilityLiveRegion="polite" style={styles.notice}>{notice}</Text>}
            <Button title={register ? 'Criar conta' : 'Entrar'} busy={pending === 'email'} disabled={busy} onPress={() => submit('email')}/>
            {!register && <>
              <View style={styles.dividerRow}><View style={styles.rule}/><Text style={styles.or}>ou</Text><View style={styles.rule}/></View>
              <Pressable accessibilityRole="button" accessibilityLabel="Entrar com Google" disabled={busy}
                accessibilityState={{busy:pending === 'google', disabled:busy}}
                onPress={() => submit('google')} style={({pressed}) => [styles.google, pressed && {opacity:0.7}]}>
                {pending === 'google' ? <ActivityIndicator color={forest}/> :
                  <Image source={require('../../assets/google-signin.png')} resizeMode="contain" style={styles.googleImage}/>}
              </Pressable>
            </>}
            <Pressable accessibilityRole="button" disabled={busy} style={styles.switch}
              onPress={() => register ? navigation.goBack() : navigation.navigate('Cadastro')}>
              <Text style={styles.switchText}>{register ? 'Já tem conta? ' : 'Primeira vez aqui? '}
                <Text style={styles.action}>{register ? 'Entrar' : 'Criar conta'}</Text>
              </Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}

const border = '#D4DED6';
const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:forest}, fill:{flex:1}, scroll:{flexGrow:1},
  hero:{width:'100%',maxWidth:590,alignSelf:'center',padding:24,justifyContent:'center',overflow:'hidden'},
  brandRow:{alignItems:'center', flexDirection:'row',gap:9,zIndex:1,alignSelf:'flex-start'},
  brandMark:{width:33,height:33,borderRadius:11,backgroundColor:lime,flexDirection:'row',alignItems:'flex-end',justifyContent:'center',gap:3,paddingBottom:8},
  markBar:{width:5,height:10,backgroundColor:forest,borderRadius:2},
  brand:{color:'#F4FAEF',fontSize:25,fontWeight:'700',letterSpacing:-1},
  art:{position:'absolute',right:-11,bottom:-15,width:138,height:114,transform:[{rotate:'-13deg'}]},
  bankCard:{position:'absolute',width:101,height:63,borderRadius:12},
  backCard:{left:14,top:6,backgroundColor:'#78A88B',transform:[{rotate:'-10deg'}]},
  middleCard:{left:26,top:14,backgroundColor:lime,transform:[{rotate:'8deg'}]},
  wallet:{position:'absolute',left:5,top:37,width:127,height:77,borderRadius:16,backgroundColor:'#367660',borderWidth:1,borderColor:'#65A487',overflow:'hidden'},
  seam:{position:'absolute',top:9,left:0,right:0,height:1,backgroundColor:'#549179'},
  clasp:{position:'absolute',right:-1,top:24,width:32,height:19,borderRadius:9,backgroundColor:'#244F40',justifyContent:'center',paddingLeft:8},
  snap:{width:5,height:5,borderRadius:3,backgroundColor:lime},
  sheet:{flexGrow:1,backgroundColor:paper,borderTopLeftRadius:30,borderTopRightRadius:30},
  form:{width:'100%',maxWidth:500,alignSelf:'center',paddingHorizontal:24,paddingVertical:28,gap:16},
  heading:{fontSize:34,letterSpacing:-1.4,color:ink,fontWeight:'800',marginBottom:4},
  fields:{gap:7},label:{fontSize:15,fontWeight:'600',color:ink},
  input:{backgroundColor:'white',borderColor:border,borderWidth:1,borderRadius:15,minHeight:52,color:ink,paddingHorizontal:14,fontSize:16},
  passwordRow:{backgroundColor:'white',borderColor:border,borderWidth:1,borderRadius:15,flexDirection:'row',alignItems:'center'},
  password:{flex:1,minHeight:52,color:ink,paddingHorizontal:14,fontSize:16},
  focus:{borderColor:'#287D55'},toggle:{minHeight:48,paddingHorizontal:12,justifyContent:'center'},
  action:{fontWeight:'700',color:forest},notice:{color:forest,fontSize:15,lineHeight:21},
  dividerRow:{flexDirection:'row',alignItems:'center',gap:12},rule:{height:StyleSheet.hairlineWidth,backgroundColor:'#AEBEB3',flex:1},
  or:{color:muted,fontSize:13},google:{minHeight:48,alignItems:'center',justifyContent:'center'},
  googleImage:{width:220,maxWidth:'100%',height:48},switch:{minHeight:44,alignItems:'center',justifyContent:'center'},
  switchText:{textAlign:'center',fontSize:15,color:muted},
});
