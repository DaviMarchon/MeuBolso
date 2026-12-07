import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors, s } from './ui';
import { money } from '../utils/finance';

export default function TransactionCard({item, onEdit, onDelete, disabled}) {
  const income = item.kind === 'income';
  const ink = income ? colors.green : colors.red;
  return <View style={[s.card,{gap:4}]}>
    <View style={s.row}>
      <View style={{width:38,height:38,borderRadius:13,backgroundColor:income ? colors.mint : colors.coral,alignItems:'center',justifyContent:'center'}}>
        <Text style={{color:ink,fontSize:21,fontWeight:'700'}}>{income ? '↙' : '↗'}</Text>
      </View>
      <View style={{flex:1,gap:3}}>
        <Text style={s.label}>{item.description}</Text>
        <Text style={[s.subtitle,{fontSize:13}]}>{item.category} · {new Date(item.created_at).toLocaleDateString('pt-BR')}</Text>
      </View>
      <Text style={[s.number,{color:ink,maxWidth:'43%',textAlign:'right'}]}>{income ? '+' : '−'} {money(item.amount_cents)}</Text>
    </View>
    {onEdit && <View style={[s.row,{justifyContent:'flex-end'}]}>
      <Pressable accessibilityRole="button" disabled={disabled} onPress={onEdit}><Text style={s.link}>Editar</Text></Pressable>
      <Pressable accessibilityRole="button" disabled={disabled} onPress={onDelete}><Text style={[s.link,{color:colors.red}]}>Excluir</Text></Pressable>
    </View>}
  </View>;
}
