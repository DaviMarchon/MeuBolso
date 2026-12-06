import React from 'react';
import { Text, View, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTransactions } from '../contexts/TransactionContext';
import { Button, ErrorText, colors, s } from '../components/ui';
import { money, totals } from '../utils/finance.js';
export default function Dashboard({ navigation }) {
  const { rows, loading, error, refresh } = useTransactions(); const t=totals(rows);
  return <SafeAreaView style={s.page} edges={['left','right']}><ScrollView contentContainerStyle={s.content} refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh}/>}><Text style={s.title}>Visão geral</Text><Text style={s.subtitle}>Acompanhe todos os seus lançamentos.</Text><ErrorText message={error}/>{!!error&&<Button title="Tentar novamente" onPress={refresh}/>}<View style={[s.card,{backgroundColor:colors.green,borderColor:colors.green}]}><Text style={{color:'white'}}>Saldo total</Text><Text style={{color:'white',fontSize:32,fontWeight:'800'}}>{money(t.balance)}</Text></View>{[['Receitas',t.income,colors.green],['Despesas',t.expense,colors.red]].map(([label,value,color])=><View key={label} style={s.card}><Text style={s.subtitle}>{label}</Text><Text style={{fontSize:24,fontWeight:'800',color}}>{money(value)}</Text></View>)}<Text style={s.subtitle}>{loading?'Atualizando dados...':`${rows.length} lançamento(s) cadastrado(s)`}</Text><Button title="+ Novo lançamento" disabled={loading||!!error} onPress={()=>navigation.navigate('Formulario')}/><Button title="Ver lançamentos" onPress={()=>navigation.navigate('Lançamentos')}/></ScrollView></SafeAreaView>;
}
