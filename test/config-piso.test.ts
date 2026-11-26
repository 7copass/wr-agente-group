import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ofertas } from '../src/config.js';

test('a tabela carregada não traz nenhum plano abaixo do piso', () => {
  const piso = ofertas.piso_parcela;
  assert.ok(piso, 'o piso precisa estar definido');
  for (const p of ofertas.planos) {
    assert.ok(p.parcela >= piso!, `plano de R$ ${p.parcela} está abaixo do piso de R$ ${piso}`);
  }
});

test('a parcela de R$ 454,93, que saiu de linha, não está mais disponível', () => {
  assert.equal(ofertas.planos.some((p) => p.parcela === 454.93), false);
});

test('sobraram planos para ofertar', () => {
  assert.ok(ofertas.planos.length >= 4, `só sobraram ${ofertas.planos.length} planos`);
});
