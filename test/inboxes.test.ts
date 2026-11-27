import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inboxesAtendidas } from '../src/webhook.js';
import { chatwootConfig } from '../src/config.js';

test('o agente atende as inboxes do arquivo de configuração', () => {
  const lista = inboxesAtendidas();
  assert.ok(lista.includes('43'), 'a 43 (número antigo) precisa continuar sendo atendida');
  assert.ok(lista.includes('65'), 'a 65 (número reconectado) precisa ser atendida');
});

test('a lista vem como texto, para comparar com o id que chega no evento', () => {
  for (const id of inboxesAtendidas()) assert.equal(typeof id, 'string');
});

test('o arquivo é a fonte da verdade e não está vazio', () => {
  assert.ok((chatwootConfig.inboxes ?? []).length > 0);
});
