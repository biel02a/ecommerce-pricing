const test = require('node:test');
const assert = require('node:assert/strict');
const { calcularPreco, calcularResultado } = require('../src/pricing');
test('preço mínimo 1', () => assert.equal(calcularPreco({"custo":145,"frete":20,"taxa":0.16,"margem":0.25}), 279.67));
test('preço mínimo 2', () => assert.equal(calcularPreco({"custo":100,"taxa":0.2,"margem":0.3}), 200));
test('preço mínimo 3', () => assert.equal(calcularPreco({"custo":1,"taxa":0.3,"margem":0.3}), 2.5));
test('prejuízo',()=>assert.equal(calcularResultado(155,{custo:145,fixa:46}).lucro,-36));
test('taxas inviáveis',()=>assert.throws(()=>calcularPreco({custo:100,taxa:.8,margem:.2}),RangeError));
