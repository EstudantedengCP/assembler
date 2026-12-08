const { test } = require("node:test");
const assert = require("node:assert/strict");
const { SymbolTable } = require("../src/symbol_table/SymbolTable");

test("R0 a R15 valem 0 a 15", () => {
  const table = new SymbolTable();
  for (let i = 0; i <= 15; i++) {
    assert.equal(table.contains(`R${i}`), true);
    assert.equal(table.getAddress(`R${i}`), i);
  }
});

test("SP, LCL, ARG, THIS, THAT, SCREEN e KBD têm os endereços fixos", () => {
  const table = new SymbolTable();
  const expected = { SP: 0, LCL: 1, ARG: 2, THIS: 3, THAT: 4, SCREEN: 16384, KBD: 24576 };
  for (const [symbol, address] of Object.entries(expected)) {
    assert.equal(table.getAddress(symbol), address, symbol);
  }
});

test("começa com exatamente os 23 símbolos pré-definidos", () => {
  assert.equal(new SymbolTable().table.size, 23);
});

test("símbolo desconhecido não está na tabela e getAddress dá erro", () => {
  const table = new SymbolTable();
  assert.equal(table.contains("LOOP"), false);
  assert.throws(() => table.getAddress("LOOP"), /Símbolo não encontrado: LOOP/);
});

test("diferencia maiúsculas de minúsculas", () => {
  const table = new SymbolTable();
  assert.equal(table.contains("r1"), false);
  assert.equal(table.contains("screen"), false);
});

test("addEntry grava rótulos e variáveis", () => {
  const table = new SymbolTable();
  table.addEntry("LOOP", 4);
  table.addEntry("i", 16);
  table.addEntry("sum", 17);
  assert.equal(table.getAddress("LOOP"), 4);
  assert.equal(table.getAddress("i"), 16);
  assert.equal(table.getAddress("sum"), 17);
  assert.equal(table.contains("i"), true);
});

test("aceita símbolos com ponto, cifrão, dois-pontos e sublinhado", () => {
  const table = new SymbolTable();
  for (const [i, symbol] of ["Main.loop", "Sys$ret.0", "a:b", "_tmp"].entries()) {
    table.addEntry(symbol, 100 + i);
    assert.equal(table.getAddress(symbol), 100 + i);
  }
});

test("cada tabela nova é independente", () => {
  const first = new SymbolTable();
  first.addEntry("x", 16);
  assert.equal(new SymbolTable().contains("x"), false);
});

test("símbolo repetido dá erro, inclusive um pré-definido", () => {
  const table = new SymbolTable();
  table.addEntry("LOOP", 4);
  assert.throws(() => table.addEntry("LOOP", 10), /Símbolo já definido: LOOP/);
  assert.throws(() => table.addEntry("SCREEN", 10), /Símbolo já definido: SCREEN/);
  assert.equal(table.getAddress("LOOP"), 4);
});

test("endereço fora de 0 a 32767 dá erro", () => {
  const table = new SymbolTable();
  assert.throws(() => table.addEntry("a", -1), /Endereço inválido/);
  assert.throws(() => table.addEntry("b", 32768), /Endereço inválido/);
  assert.throws(() => table.addEntry("c", 1.5), /Endereço inválido/);
  table.addEntry("d", 0);
  table.addEntry("e", 32767);
  assert.equal(table.getAddress("e"), 32767);
});
