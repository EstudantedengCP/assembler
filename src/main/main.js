// Main: orquestra Parser, Code e SymbolTable.
// Etapa 1: tradução sem símbolos.
// Etapa 2: duas passagens (rótulos -> código, variáveis a partir de 16).
// Responsável: Augusto

const fs = require("fs");
const path = require("path");
const { Parser, A_INSTRUCTION, C_INSTRUCTION, L_INSTRUCTION } = require("../parser/Parser");
const Code = require("../code/Code");
const { SymbolTable } = require("../symbol_table/SymbolTable");

const MAX_A_VALUE = 32767; // maior valor que cabe em 15 bits
const FIRST_VARIABLE_ADDRESS = 16; // variáveis são alocadas a partir de RAM[16]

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
 * Primeira passagem: registra cada rótulo (XXX) com o endereço da
 * próxima instrução. Só A e C contam como instrução; nenhum código é gerado.
 * @param {string} inputPath caminho do .asm
 * @param {SymbolTable} table tabela a ser preenchida
 */
function firstPass(inputPath, table) {
  const parser = new Parser(inputPath);
  let rom = 0;

  while (parser.hasMoreInstructions()) {
    parser.advance();
    if (parser.instructionType() === L_INSTRUCTION) {
      table.addEntry(parser.symbol(), rom);
    } else {
      rom += 1;
    }
  }
}

/**
 * Segunda passagem: gera o código. Para cada @xxx:
 * número -> usa o número; símbolo conhecido (pré-definido ou rótulo) ->
 * usa o endereço da tabela; senão é variável nova -> próximo endereço livre.
 * @param {string} inputPath caminho do .asm
 * @param {SymbolTable} table tabela já com os rótulos
 * @returns {string[]} linhas binárias do .hack
 */
function secondPass(inputPath, table) {
  const parser = new Parser(inputPath);
  const output = [];
  let nextVariable = FIRST_VARIABLE_ADDRESS;

  while (parser.hasMoreInstructions()) {
    parser.advance();
    const type = parser.instructionType();

    if (type === A_INSTRUCTION) {
      const s = parser.symbol();
      let value;
      if (/^\d+$/.test(s)) {
        value = Number(s);
      } else {
        if (!table.contains(s)) {
          table.addEntry(s, nextVariable);
          nextVariable += 1;
        }
        value = table.getAddress(s);
      }
      output.push(encodeA(value));
    } else if (type === C_INSTRUCTION) {
      output.push(encodeC(parser));
    }
    // L_INSTRUCTION: não gera código
  }

  return output;
}

/**
 * Traduz um programa completo (com ou sem símbolos) em duas passagens.
 * @param {string} inputPath caminho do .asm
 * @returns {string[]} linhas binárias do .hack
 */
function translate(inputPath) {
  const table = new SymbolTable();
  firstPass(inputPath, table);
  return secondPass(inputPath, table);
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

module.exports = { main, assemble, translate, firstPass, secondPass, encodeA };
