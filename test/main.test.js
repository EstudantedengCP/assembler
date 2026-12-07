const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { translate, encodeA } = require("../src/main/main");

/** Grava um .asm temporário e devolve as linhas do .hack traduzido. */
function translateSource(source) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "main-"));
  const file = path.join(dir, "Test.asm");
  fs.writeFileSync(file, source);
  return translate(file);
}

const MAX = `
   @R0
   D=M              // D = primeiro número
   @R1
   D=D-M            // D = primeiro - segundo
   @OUTPUT_FIRST
   D;JGT            // se D > 0, o primeiro é maior
   @R1
   D=M
   @OUTPUT_D
   0;JMP
(OUTPUT_FIRST)
   @R0
   D=M
(OUTPUT_D)
   @R2
   M=D              // RAM[2] = maior
(INFINITE_LOOP)
   @INFINITE_LOOP
   0;JMP
`;

const MAX_L = `
@0
D=M
@1
D=D-M
@10
D;JGT
@1
D=M
@12
0;JMP
@0
D=M
@2
M=D
@14
0;JMP
`;

const RECT = `
   @0
   D=M
   @INFINITE_LOOP
   D;JLE
   @n
   M=D
   @SCREEN
   D=A
   @addr
   M=D
(LOOP)
   @addr
   A=M
   M=-1
   @addr
   D=M
   @32
   D=D+A
   @addr
   M=D
   @n
   DM=M-1
   @LOOP
   D;JGT
(INFINITE_LOOP)
   @INFINITE_LOOP
   0;JMP
`;

const RECT_L = `
@0
D=M
@23
D;JLE
@16
M=D
@16384
D=A
@17
M=D
@17
A=M
M=-1
@17
D=M
@32
D=D+A
@17
M=D
@16
MD=M-1
@10
D;JGT
@23
0;JMP
`;

test("Max com símbolos gera o mesmo código que MaxL", () => {
  assert.deepEqual(translateSource(MAX), translateSource(MAX_L));
});

test("Rect com variáveis, SCREEN e DM= gera o mesmo código que RectL", () => {
  assert.deepEqual(translateSource(RECT), translateSource(RECT_L));
});

test("rótulo usado antes da declaração aponta para a instrução certa", () => {
  const out = translateSource("@END\n0;JMP\nD=A\n(END)\n@END\n0;JMP\n");
  assert.equal(out[0], encodeA(3)); // (END) não conta como instrução
  assert.equal(out[3], encodeA(3));
  assert.equal(out.length, 5);
});

test("variáveis são alocadas a partir de 16, na ordem em que aparecem", () => {
  const out = translateSource("@i\n@sum\n@i\n@j\n");
  assert.deepEqual(out, [encodeA(16), encodeA(17), encodeA(16), encodeA(18)]);
});

test("símbolos pré-definidos usam os endereços fixos", () => {
  const out = translateSource("@SP\n@THAT\n@R15\n@SCREEN\n@KBD\n");
  assert.deepEqual(out, [encodeA(0), encodeA(4), encodeA(15), encodeA(16384), encodeA(24576)]);
});
