import React from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTransactions } from '../contexts/TransactionContext';
import { money, totals } from '../utils/finance';
import { Button, colors, ErrorText, s } from '../components/ui';
import TransactionCard from '../components/TransactionCard';

export default function Dashboard({navigation}) {
  const {rows, loading, error, refresh} = useTransactions();
  const {balance, income, expense} = totals(rows);
  const pending = loading && rows.length === 0;
  const value = cents => pending || (error && !rows.length) ? '—' : money(cents);

  return <SafeAreaView style={s.page} edges={['top','left','right']}>
    <ScrollView contentContainerStyle={s.content} refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh}/>}>
      <Text style={s.title}>Resumo</Text>
      <View style={{overflow:'hidden',backgroundColor:'#103C32',borderRadius:28,padding:24,gap:10}}>
        {[0,1,2].map(i => <View key={i} pointerEvents="none" style={{position:'absolute',right:-115+i*11,top:-110+i*9,width:230,height:230,borderWidth:1,borderColor:'#316052',borderRadius:115}}/>)}
        <Text style={{color:'#E0EDDF',fontSize:16}}>Saldo total</Text>
        <Text adjustsFontSizeToFit numberOfLines={1} style={[s.number,{fontSize:40,letterSpacing:-1.6,color:'white'}]}>{value(balance)}</Text>
        <View style={{marginTop:12,alignSelf:'flex-start'}}>
          <Pressable accessibilityRole="button" disabled={loading || !!error} onPress={() => navigation.navigate('Formulario')}
            style={({pressed}) => ({backgroundColor:colors.tint,opacity:loading || error || pressed ? 0.65 : 1,borderRadius:22,paddingHorizontal:18,minHeight:44,justifyContent:'center'})}>
            <Text style={{color:'#163B28',fontWeight:'700'}}>＋ Novo lançamento</Text>
          </Pressable>
        </View>
      </View>
      <View style={[s.row,{alignItems:'stretch',flexWrap:'wrap'}]}>
        {[[true,'Receitas',income],[false,'Despesas',expense]].map(([isIncome,label,total]) =>
          <View key={label} style={[s.card,{flexGrow:1,flexBasis:135}]}>
            <Text style={s.subtitle}>{isIncome ? '↙' : '↗'}  {label}</Text>
            <Text style={[s.number,{fontSize:19,color:isIncome ? colors.green : colors.red}]}>{value(total)}</Text>
          </View>)}
      </View>
      <ErrorText message={error}/>
      {error ? <Button title="Tentar novamente" onPress={refresh}/> : null}
      <View style={[s.row,{justifyContent:'space-between',flexWrap:'wrap'}]}>
        <Text style={s.section}>Recentes</Text>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('Lançamentos')}><Text style={s.link}>Ver todos</Text></Pressable>
      </View>
      {rows.slice(0,3).map(item => <TransactionCard key={item.id} item={item}/>)}
      {!rows.length && !error && <View style={s.card}><Text style={s.subtitle}>{pending ? 'Carregando lançamentos…' : 'Seu primeiro lançamento aparecerá aqui.'}</Text></View>}
    </ScrollView>
  </SafeAreaView>;
}
