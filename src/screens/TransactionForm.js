import React,{useState} from 'react';
import { Text,View,Pressable } from 'react-native';
import { useTransactions } from '../contexts/TransactionContext';
import { Button,Field,FormPage,ErrorText,Segments,colors,s } from '../components/ui';
import { parseAmount } from '../utils/finance.js';
import { successFeedback } from '../utils/haptics';
const categories={expense:['Alimentação','Transporte','Moradia','Lazer','Saúde','Educação','Outros'],income:['Salário','Freelance','Outros']};
export default function TransactionForm({route,navigation}) {
 const {rows,save}=useTransactions(); const id=route.params?.id; const item=rows.find(r=>r.id===id);
 const [kind,setKind]=useState(item?.kind||'expense'),[description,setDescription]=useState(item?.description||''),[amount,setAmount]=useState(item?(item.amount_cents/100).toFixed(2).replace('.',','):''),[category,setCategory]=useState(item?.category||'Alimentação'),[busy,setBusy]=useState(false),[error,setError]=useState('');
 async function submit(){setError('');const cents=parseAmount(amount);if(!description.trim())return setError('Informe uma descrição.');if(cents===null)return setError('Informe um valor positivo, por exemplo 25,90.');setBusy(true);try{await save({kind,description:description.trim(),amount_cents:cents,category},id);successFeedback();navigation.goBack();}catch{setError('Não foi possível salvar. Verifique a conexão e tente novamente.');}finally{setBusy(false);}}
 if(id&&!item)return <FormPage header><ErrorText message="Lançamento não encontrado."/><Button title="Voltar" onPress={()=>navigation.goBack()}/></FormPage>;
 return <FormPage header>
   <Text style={s.title}>{id ? 'Editar lançamento' : 'Novo lançamento'}</Text>
   <Segments options={[['expense','Despesa'],['income','Receita']]} value={kind} disabled={busy}
     onChange={next => { if (next !== kind) { setKind(next); setCategory(categories[next][0]); } }}/>
   <View style={s.card}>
     <Field label="Valor (R$)" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="0,00" editable={!busy}/>
     <Field label="Descrição" value={description} onChangeText={setDescription} maxLength={100} placeholder="Ex.: Mercado" editable={!busy}/>
   </View>
   <Text style={s.section}>Categoria</Text>
   <View style={[s.row,{flexWrap:'wrap'}]}>{categories[kind].map(c =>
     <Pressable key={c} disabled={busy} accessibilityRole="button" accessibilityState={{selected:category === c}}
       onPress={() => setCategory(c)} style={{minHeight:44,justifyContent:'center',paddingHorizontal:16,borderRadius:22,
         backgroundColor:category === c ? colors.green : colors.white}}>
       <Text style={{fontWeight:'600',color:category === c ? 'white' : colors.dark}}>{c}</Text>
     </Pressable>)}</View>
   <ErrorText message={error}/>
   <Button title="Salvar lançamento" busy={busy} onPress={submit}/>
 </FormPage>;
}
