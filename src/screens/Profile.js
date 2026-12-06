import React,{useState} from 'react';
import { Text,View,Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';
import { Button,ErrorText,s } from '../components/ui';
import { successFeedback } from '../utils/haptics';
export default function Profile(){const {session,signOut}=useAuth();const [busy,setBusy]=useState(false),[error,setError]=useState('');async function exit(){setBusy(true);setError('');try{await signOut();}catch{setError('Não foi possível sair. Tente novamente.');}finally{setBusy(false);}}return <SafeAreaView style={s.page} edges={['left','right']}><View style={s.content}><Text style={s.title}>Meu perfil</Text><View style={s.card}><Text style={s.label}>Conta conectada</Text><Text selectable style={s.subtitle}>{session.user.email}</Text></View><View style={s.card}><Text style={s.label}>Recurso nativo</Text><Text style={s.subtitle}>Teste a resposta tátil do aparelho. A vibração também é acionada ao salvar ou excluir um lançamento.</Text><Button title="Testar vibração" onPress={successFeedback}/></View><ErrorText message={error}/><Button title="Sair da conta" danger busy={busy} onPress={()=>Alert.alert('Encerrar sessão?','Você poderá entrar novamente.',[{text:'Cancelar',style:'cancel'},{text:'Sair',onPress:exit}])}/></View></SafeAreaView>;}
