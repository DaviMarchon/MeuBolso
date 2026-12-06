const test=require('node:test');const assert=require('node:assert/strict');const {parseAmount,totals,money}=require('../src/utils/finance.js');
test('converte valores em centavos',()=>{assert.equal(parseAmount('25,90'),2590);assert.equal(parseAmount('1.01'),101);assert.equal(parseAmount('0,01'),1);});
test('rejeita valores inválidos',()=>{for(const v of ['','0','-1','1,234','abc','1e3','100000000'])assert.equal(parseAmount(v),null);});
test('calcula saldo sem erro de ponto flutuante',()=>assert.deepEqual(totals([{kind:'income',amount_cents:10001},{kind:'expense',amount_cents:2590}]),{income:10001,expense:2590,balance:7411}));
test('saldo negativo e vazio',()=>{assert.equal(totals([{kind:'expense',amount_cents:50}]).balance,-50);assert.equal(totals([]).balance,0);assert.match(money(1234),/12,34/);});
