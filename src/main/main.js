// Main: orquestra Parser, Code e SymbolTable.
// Etapa 1: tradução sem símbolos.
// Etapa 2: duas passagens (rótulos -> código, variáveis a partir de 16).
// Responsável: Augusto

const fs = require("fs");
const path = require("path");
const { Parser, A_INSTRUCTION, C_INSTRUCTION } = require("../parser/Parser");
const Code = require("../code/Code");

const MAX_A_VALUE = 32767; // maior valor que cabe em 15 bits

/**
 * Codifica uma A-instruction: "0" + valor em 15 bits.
 * @param {number} value 0 a 32767
 * @returns {string} 16 bits
 */
function encodeA(value) {
  if (!Number.isInteger(value) || value < 0 || value > MAX_A_VALUE) {
    throw new Error(`Valor fora do intervalo de 15 bits: ${value}`);
  }
  return "0" + value.toString(2).padStart(15, "0");
}

/**
 * Codifica uma C-instruction: "111" + comp(7) + dest(3) + jump(3).
 * @param {Parser} parser posicionado numa C-instruction
 * @returns {string} 16 bits
 */
function encodeC(parser) {
  return "111" + Code.comp(parser.comp()) + Code.dest(parser.dest()) + Code.jump(parser.jump());
}

/**
 * Etapa 1: traduz um programa sem símbolos (toda A-instruction é um número).
 * @param {string} inputPath caminho do .asm
 * @returns {string[]} linhas binárias do .hack
 */
function translate(inputPath) {
  const parser = new Parser(inputPath);
  const output = [];

  while (parser.hasMoreInstructions()) {
    parser.advance();
    const type = parser.instructionType();

    if (type === A_INSTRUCTION) {
      const s = parser.symbol();
      if (!/^\d+$/.test(s)) {
        throw new Error(`Símbolo "${s}" não suportado na Etapa 1 (só números)`);
      }
      output.push(encodeA(Number(s)));
    } else if (type === C_INSTRUCTION) {
      output.push(encodeC(parser));
    }
    // L_INSTRUCTION: não gera código
  }

  return output;
}

/**
 * Traduz o .asm e grava o .hack na mesma pasta, com o mesmo nome.
 * @param {string} inputPath caminho do .asm
 * @returns {string} caminho do .hack gerado
 */
function assemble(inputPath) {
  const outputPath = path.join(
    path.dirname(inputPath),
    path.basename(inputPath, ".asm") + ".hack"
  );
  const lines = translate(inputPath);
  fs.writeFileSync(outputPath, lines.map((l) => l + "\n").join(""));
  return outputPath;
}

function main(args) {
  if (args.length !== 1 || !args[0].endsWith(".asm")) {
    console.error("Uso: ./assembler caminho/Prog.asm");
    process.exit(1);
  }
  try {
    const out = assemble(args[0]);
    console.log(`Gerado: ${out}`);
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { main, assemble, translate, encodeA };
