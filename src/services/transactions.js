import { supabase } from './supabase';
export async function listTransactions(userId) {
  const rows = []; const size = 500;
  for (let start = 0; ; start += size) {
    const { data, error } = await supabase.from('transactions').select('*').eq('user_id', userId).order('created_at', { ascending: false }).order('id').range(start, start + size - 1);
    if (error) throw error; rows.push(...data); if (data.length < size) return rows;
  }
}
export async function saveTransaction(userId, values, id) {
  const table = supabase.from('transactions');
  const query = id ? table.update(values).eq('id', id).eq('user_id', userId) : table.insert({ ...values, user_id: userId });
  const { data, error } = await query.select().single(); if (error) throw error; return data;
}
export async function deleteTransaction(userId, id) {
  const { error } = await supabase.from('transactions').delete().eq('id', id).eq('user_id', userId).select('id').single(); if (error) throw error;
}
