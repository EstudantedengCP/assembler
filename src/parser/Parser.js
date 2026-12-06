// Parser: lê o .asm, remove comentários e espaços e entrega
// uma instrução por vez, já decomposta.
// Responsável: Augusto

const A_INSTRUCTION = "A_INSTRUCTION"; // @xxx
const C_INSTRUCTION = "C_INSTRUCTION"; // dest=comp;jump
const L_INSTRUCTION = "L_INSTRUCTION"; // (XXX)

class Parser {
  /** @param {string} filename caminho do arquivo .asm */
  constructor(filename) {
    // TODO: ler o arquivo, descartar comentários (//), espaços e linhas vazias
    this.lines = [];
    this.index = -1;
    this.current = null;
  }

  /** @returns {boolean} ainda há instruções a ler? */
  hasMoreInstructions() {
    throw new Error("Parser.hasMoreInstructions não implementado");
  }

  /** Avança para a próxima instrução (só chamar se hasMoreInstructions()). */
  advance() {
    throw new Error("Parser.advance não implementado");
  }

  /** @returns {"A_INSTRUCTION"|"C_INSTRUCTION"|"L_INSTRUCTION"} */
  instructionType() {
    throw new Error("Parser.instructionType não implementado");
  }

  /** Para @xxx ou (xxx), retorna "xxx". */
  symbol() {
    throw new Error("Parser.symbol não implementado");
  }

  /** Parte dest da C-instruction, ex.: "MD" ou "" se ausente. */
  dest() {
    throw new Error("Parser.dest não implementado");
  }

  /** Parte comp da C-instruction, ex.: "M+1". */
  comp() {
    throw new Error("Parser.comp não implementado");
  }

  /** Parte jump da C-instruction, ex.: "JGT" ou "" se ausente. */
  jump() {
    throw new Error("Parser.jump não implementado");
  }
}

module.exports = { Parser, A_INSTRUCTION, C_INSTRUCTION, L_INSTRUCTION };
