function parseAmount(text) {
  const clean = String(text).trim();
  if (!/^\d{1,8}([,.]\d{1,2})?$/.test(clean)) return null;
  const cents = Math.round(Number(clean.replace(',', '.')) * 100);
  return cents > 0 && cents <= 9999999999 ? cents : null;
}
function totals(rows) {
  return rows.reduce((acc, row) => {
    const cents = Number(row.amount_cents);
    if (row.kind === 'income') acc.income += cents; else acc.expense += cents;
    acc.balance = acc.income - acc.expense; return acc;
  }, { income: 0, expense: 0, balance: 0 });
}
function money(cents) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100); }
module.exports = { parseAmount, totals, money };
