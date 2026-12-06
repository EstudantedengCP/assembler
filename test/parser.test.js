const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const {
  Parser,
  cleanLine,
  A_INSTRUCTION,
  C_INSTRUCTION,
  L_INSTRUCTION,
} = require("../src/parser/Parser");

/** Cria um .asm temporário com o conteúdo dado e devolve um Parser dele. */
function parserFrom(source) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "parser-"));
  const file = path.join(dir, "Test.asm");
  fs.writeFileSync(file, source);
  return new Parser(file);
}

/** Lê todas as instruções do parser como objetos simples. */
function readAll(parser) {
  const result = [];
  while (parser.hasMoreInstructions()) {
    parser.advance();
    const type = parser.instructionType();
    if (type === C_INSTRUCTION) {
      result.push({ type, dest: parser.dest(), comp: parser.comp(), jump: parser.jump() });
    } else {
      result.push({ type, symbol: parser.symbol() });
    }
  }
  return result;
}

test("cleanLine remove comentários e espaços", () => {
  assert.equal(cleanLine("   D = M + 1   // incrementa"), "D=M+1");
  assert.equal(cleanLine("// só comentário"), "");
  assert.equal(cleanLine("\t@21\r"), "@21");
  assert.equal(cleanLine(""), "");
});

test("ignora linhas vazias, comentários e CRLF do Windows", () => {
  const p = parserFrom("// cabeçalho\r\n\r\n@2\r\n  D=A // comentário\r\n\r\n");
  assert.deepEqual(readAll(p), [
    { type: A_INSTRUCTION, symbol: "2" },
    { type: C_INSTRUCTION, dest: "D", comp: "A", jump: "" },
  ]);
});

test("identifica os três tipos de instrução", () => {
  const p = parserFrom("@100\n(LOOP)\n0;JMP\n@LOOP\n");
  assert.deepEqual(readAll(p), [
    { type: A_INSTRUCTION, symbol: "100" },
    { type: L_INSTRUCTION, symbol: "LOOP" },
    { type: C_INSTRUCTION, dest: "", comp: "0", jump: "JMP" },
    { type: A_INSTRUCTION, symbol: "LOOP" },
  ]);
});

test("decompõe C-instructions com e sem dest/jump", () => {
  const p = parserFrom("MD=M+1\nD;JGT\nAMD=D|A;JNE\nM=-1\nD-M\n");
  assert.deepEqual(readAll(p), [
    { type: C_INSTRUCTION, dest: "MD", comp: "M+1", jump: "" },
    { type: C_INSTRUCTION, dest: "", comp: "D", jump: "JGT" },
    { type: C_INSTRUCTION, dest: "AMD", comp: "D|A", jump: "JNE" },
    { type: C_INSTRUCTION, dest: "M", comp: "-1", jump: "" },
    { type: C_INSTRUCTION, dest: "", comp: "D-M", jump: "" },
  ]);
});

test("símbolos com ponto, cifrão e sublinhado", () => {
  const p = parserFrom("@ball.setdestination$if_end0\n(Main.main$ret.1)\n");
  assert.deepEqual(readAll(p), [
    { type: A_INSTRUCTION, symbol: "ball.setdestination$if_end0" },
    { type: L_INSTRUCTION, symbol: "Main.main$ret.1" },
  ]);
});

test("arquivo vazio não tem instruções", () => {
  const p = parserFrom("// nada aqui\n\n");
  assert.equal(p.hasMoreInstructions(), false);
});
