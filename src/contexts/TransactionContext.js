import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { listTransactions, saveTransaction, deleteTransaction } from '../services/transactions';
const Context = createContext(null);
export function TransactionProvider({ userId, children }) {
  const [rows, setRows] = useState([]), [loading, setLoading] = useState(true), [error, setError] = useState('');
  const version = useRef(0);
  const refresh = useCallback(async () => {
    const request = ++version.current; setLoading(true); setError('');
    try { const data = await listTransactions(userId); if (request === version.current) setRows(data); }
    catch { if (request === version.current) setError('Não foi possível carregar os lançamentos. Verifique a conexão.'); }
    finally { if (request === version.current) setLoading(false); }
  }, [userId]);
  useEffect(() => { refresh(); return () => { version.current++; }; }, [refresh]);
  const save = async (values, id) => {
    const row = await saveTransaction(userId, values, id); version.current++; setLoading(false);
    setRows(old => id ? old.map(item => item.id === id ? row : item) : [row, ...old]);
  };
  const remove = async id => {
    await deleteTransaction(userId, id); version.current++; setLoading(false); setRows(old => old.filter(item => item.id !== id));
  };
  return <Context.Provider value={{ rows, loading, error, refresh, save, remove }}>{children}</Context.Provider>;
}
export const useTransactions = () => useContext(Context);
