import React, { useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTransactions } from '../contexts/TransactionContext';
import { successFeedback } from '../utils/haptics';
import TransactionCard from '../components/TransactionCard';
import { Button, ErrorText, Segments, colors, s } from '../components/ui';

const filters = [['all','Todos'],['income','Receitas'],['expense','Despesas']];

export default function Transactions({navigation}) {
  const {rows, loading, error, refresh, remove} = useTransactions();
  const [filter, setFilter] = useState('all');
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState('');
  const disabled = loading || busy || !!error;

  function confirm(item) {
    Alert.alert('Excluir lançamento?', item.description, [
      {text:'Cancelar', style:'cancel'},
      {text:'Excluir', style:'destructive', onPress:async () => {
        setBusy(true);
        setFailure('');
        try { await remove(item.id); successFeedback(); }
        catch { setFailure('Não foi possível excluir. Tente novamente.'); }
        finally { setBusy(false); }
      }},
    ]);
  }

  return <SafeAreaView style={s.page} edges={['top','left','right']}>
    <FlatList contentContainerStyle={s.content} refreshing={loading} onRefresh={refresh}
      data={rows.filter(item => filter === 'all' || item.kind === filter)} keyExtractor={item => item.id}
      ListHeaderComponent={<View style={{gap:16}}>
        <Text style={s.title}>Lançamentos</Text>
        <Segments options={filters} value={filter} onChange={setFilter}/>
        <Button title="＋ Novo lançamento" disabled={disabled} onPress={() => navigation.navigate('Formulario')}/>
        <ErrorText message={failure || error}/>
        {!!error && <Button title="Tentar novamente" onPress={refresh}/>}
        {busy && <ActivityIndicator color={colors.green}/>}
      </View>}
      renderItem={({item}) => <TransactionCard item={item} disabled={disabled}
        onEdit={() => navigation.navigate('Formulario',{id:item.id})} onDelete={() => confirm(item)}/>}
      ListEmptyComponent={<View style={s.card}><Text style={s.subtitle}>
        {loading ? 'Carregando…' : error ? 'Lista indisponível.' : 'Nenhum lançamento neste filtro.'}
      </Text></View>}/>
  </SafeAreaView>;
}
