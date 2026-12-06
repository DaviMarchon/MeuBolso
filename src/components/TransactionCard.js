import React from 'react';
import { Text, View, Pressable } from 'react-native';
import { colors,s } from './ui';
import { money } from '../utils/finance.js';
export default function TransactionCard({ item,onEdit,onDelete,disabled }) {
 const income=item.kind==='income';
 return <View style={s.card}><View style={s.row}><View style={{flex:1}}><Text style={s.label}>{item.description}</Text><Text style={s.subtitle}>{item.category} • {new Date(item.created_at).toLocaleDateString('pt-BR')}</Text></View><Text style={{fontWeight:'800',color:income?colors.green:colors.red}}>{income?'+':'−'} {money(item.amount_cents)}</Text></View><View style={[s.row,{justifyContent:'flex-end'}]}><Pressable disabled={disabled} onPress={onEdit}><Text style={s.link}>Editar</Text></Pressable><Pressable disabled={disabled} onPress={onDelete}><Text style={[s.link,{color:colors.red}]}>Excluir</Text></Pressable></View></View>;
}
