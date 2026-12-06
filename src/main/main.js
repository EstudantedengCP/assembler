// Main: orquestra Parser, Code e SymbolTable.
// Etapa 1: tradução sem símbolos.
// Etapa 2: duas passagens (rótulos -> código, variáveis a partir de 16).
// Responsável: Augusto

const path = require("path");
// const fs = require("fs");
// const { Parser, A_INSTRUCTION, C_INSTRUCTION, L_INSTRUCTION } = require("../parser/Parser");
// const Code = require("../code/Code");
// const { SymbolTable } = require("../symbol_table/SymbolTable");

/**
 * @param {string} inputPath caminho do .asm
 * @returns {string} caminho do .hack gerado (mesma pasta, mesmo nome)
 */
function assemble(inputPath) {
  const outputPath = path.join(
    path.dirname(inputPath),
    path.basename(inputPath, ".asm") + ".hack"
  );
  // TODO: Etapa 1 — percorrer o Parser e escrever uma linha de 16 bits por instrução
  // TODO: Etapa 2 — primeira passagem (rótulos) + segunda passagem (código)
  throw new Error("assemble não implementado");
}

function main(args) {
  if (args.length !== 1 || !args[0].endsWith(".asm")) {
    console.error("Uso: ./assembler caminho/Prog.asm");
    process.exit(1);
  }
  const out = assemble(args[0]);
  console.log(`Gerado: ${out}`);
}

module.exports = { main, assemble };
