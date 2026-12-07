import React, { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';
import { Button, colors, ErrorText, s } from '../components/ui';

export default function Profile() {
  const { session, signOut } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const email = session?.user?.email || '';
  const name = session?.user?.user_metadata?.full_name || email.split('@')[0] || 'Minha conta';

  async function exit() {
    setBusy(true);
    setError('');
    try { await signOut(); }
    catch { setError('Não foi possível sair. Tente novamente.'); }
    finally { setBusy(false); }
  }

  return <SafeAreaView edges={['top','left','right']} style={s.page}>
    <ScrollView contentContainerStyle={s.content}>
      <Text style={s.title}>Perfil</Text>
      <View style={[s.card,{alignItems:'center', paddingVertical:30, gap:12}]}>
        <View style={{width:72,height:72,borderRadius:36,backgroundColor:colors.mint,alignItems:'center',justifyContent:'center'}}>
          <Text style={{fontSize:32,fontWeight:'700',color:colors.green}}>{name.charAt(0).toLocaleUpperCase('pt-BR')}</Text>
        </View>
        <Text style={[s.section,{textAlign:'center'}]}>{name}</Text>
        <Text selectable style={[s.subtitle,{textAlign:'center'}]}>{email}</Text>
      </View>
      <ErrorText message={error}/>
      <Button title="Sair da conta" danger busy={busy} onPress={() => Alert.alert(
        'Encerrar sessão?', 'Você poderá entrar novamente com sua conta.',
        [{text:'Cancelar',style:'cancel'},{text:'Sair',style:'destructive',onPress:exit}]
      )}/>
    </ScrollView>
  </SafeAreaView>;
}
