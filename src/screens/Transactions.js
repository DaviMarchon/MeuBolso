import React,{useState} from 'react';
import { Alert, FlatList, Text, View, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTransactions } from '../contexts/TransactionContext';
import TransactionCard from '../components/TransactionCard';
import { Button, ErrorText, colors,s } from '../components/ui';
import { successFeedback } from '../utils/haptics';
export default function Transactions({navigation}) {
 const {rows,loading,error,refresh,remove}=useTransactions(); const [filter,setFilter]=useState('all'),[busy,setBusy]=useState(false),[failure,setFailure]=useState('');
 const filtered=rows.filter(r=>filter==='all'||r.kind===filter);
 function confirm(item){Alert.alert('Excluir lançamento?',item.description,[{text:'Cancelar',style:'cancel'},{text:'Excluir',style:'destructive',onPress:async()=>{setBusy(true);setFailure('');try{await remove(item.id);successFeedback();}catch{setFailure('Não foi possível excluir. Tente novamente.');}finally{setBusy(false);}}}]);}
 return <SafeAreaView style={s.page} edges={['left','right']}><View style={s.content}><Text style={s.title}>Lançamentos</Text><Button title="+ Novo lançamento" disabled={busy||loading||!!error} onPress={()=>navigation.navigate('Formulario')}/><View style={[s.row,{flexWrap:'wrap'}]}>{[['all','Todos'],['income','Receitas'],['expense','Despesas']].map(([id,label])=><Pressable key={id} onPress={()=>setFilter(id)} style={{padding:10,borderRadius:10,backgroundColor:filter===id?colors.green:colors.white}}><Text style={{color:filter===id?'white':colors.dark,fontWeight:'700'}}>{label}</Text></Pressable>)}</View><ErrorText message={failure||error}/>{busy&&<ActivityIndicator color={colors.green}/>}</View><FlatList data={filtered} keyExtractor={item=>item.id} contentContainerStyle={{paddingHorizontal:20,paddingBottom:20,gap:10}} refreshing={loading} onRefresh={refresh} renderItem={({item})=><TransactionCard item={item} disabled={busy||loading||!!error} onEdit={()=>navigation.navigate('Formulario',{id:item.id})} onDelete={()=>confirm(item)}/>} ListEmptyComponent={<Text style={s.subtitle}>{loading?'Carregando...':error?'Puxe para atualizar.':'Nenhum lançamento encontrado.'}</Text>}/></SafeAreaView>;
}
