const { test } = require("node:test");
const assert = require("node:assert/strict");
const Code = require("../src/code/Code");

const DEST = {
  "": "000",
  M: "001",
  D: "010",
  MD: "011",
  A: "100",
  AM: "101",
  AD: "110",
  AMD: "111",
};

const JUMP = {
  "": "000",
  JGT: "001",
  JEQ: "010",
  JGE: "011",
  JLT: "100",
  JNE: "101",
  JLE: "110",
  JMP: "111",
};

const COMP_A0 = {
  "0": "101010",
  "1": "111111",
  "-1": "111010",
  D: "001100",
  A: "110000",
  "!D": "001101",
  "!A": "110001",
  "-D": "001111",
  "-A": "110011",
  "D+1": "011111",
  "A+1": "110111",
  "D-1": "001110",
  "A-1": "110010",
  "D+A": "000010",
  "D-A": "010011",
  "A-D": "000111",
  "D&A": "000000",
  "D|A": "010101",
};

const COMP_A1 = {
  M: "110000",
  "!M": "110001",
  "-M": "110011",
  "M+1": "110111",
  "M-1": "110010",
  "D+M": "000010",
  "D-M": "010011",
  "M-D": "000111",
  "D&M": "000000",
  "D|M": "010101",
};

test("dest: todas as 8 entradas da tabela", () => {
  for (const [mnemonic, bits] of Object.entries(DEST)) {
    assert.equal(Code.dest(mnemonic), bits, `dest(${JSON.stringify(mnemonic)})`);
  }
});

test("jump: todas as 8 entradas da tabela", () => {
  for (const [mnemonic, bits] of Object.entries(JUMP)) {
    assert.equal(Code.jump(mnemonic), bits, `jump(${JSON.stringify(mnemonic)})`);
  }
});

test("comp com a=0: as 18 entradas que usam A", () => {
  for (const [mnemonic, bits] of Object.entries(COMP_A0)) {
    assert.equal(Code.comp(mnemonic), "0" + bits, `comp(${mnemonic})`);
  }
});

test("comp com a=1: as 10 entradas que usam M", () => {
  for (const [mnemonic, bits] of Object.entries(COMP_A1)) {
    assert.equal(Code.comp(mnemonic), "1" + bits, `comp(${mnemonic})`);
  }
});

test("trocar A por M só muda o bit a", () => {
  for (const [mnemonic, bits] of Object.entries(COMP_A1)) {
    assert.equal(Code.comp(mnemonic.replace("M", "A")).slice(1), bits);
  }
});

test("DM e ADM são sinônimos de MD e AMD", () => {
  assert.equal(Code.dest("DM"), Code.dest("MD"));
  assert.equal(Code.dest("ADM"), Code.dest("AMD"));
  assert.equal(Code.dest("DM"), "011");
  assert.equal(Code.dest("ADM"), "111");
});

test("campo vazio vale 000 em dest e jump", () => {
  assert.equal(Code.dest(""), "000");
  assert.equal(Code.jump(""), "000");
});

test("mnemônicos inválidos lançam erro com o campo e o valor", () => {
  assert.throws(() => Code.dest("X"), /dest inválido: X/);
  assert.throws(() => Code.comp("D+2"), /comp inválido: D\+2/);
  assert.throws(() => Code.comp(""), /comp inválido/);
  assert.throws(() => Code.jump("JXX"), /jump inválido: JXX/);
  assert.throws(() => Code.jump("jmp"), /jump inválido: jmp/);
  assert.throws(() => Code.comp("toString"), /comp inválido: toString/);
});

test("exemplo do enunciado: MD=M+1 vira 1111110111011000", () => {
  const word = "111" + Code.comp("M+1") + Code.dest("MD") + Code.jump("");
  assert.equal(word, "1111110111011000");
});
