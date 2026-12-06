// Parser: lê o .asm, remove comentários e espaços e entrega
// uma instrução por vez, já decomposta.
// Responsável: Augusto

const fs = require("fs");

const A_INSTRUCTION = "A_INSTRUCTION"; // @xxx
const C_INSTRUCTION = "C_INSTRUCTION"; // dest=comp;jump
const L_INSTRUCTION = "L_INSTRUCTION"; // (XXX)

/**
 * Limpa uma linha do .asm: remove o comentário (// até o fim da linha)
 * e todos os espaços em branco, inclusive tabs e o \r do Windows.
 * @param {string} line
 * @returns {string} instrução limpa, ou "" se a linha não tem instrução
 */
function cleanLine(line) {
  const semComentario = line.split("//")[0];
  return semComentario.replace(/\s+/g, "");
}

class Parser {
  /** @param {string} filename caminho do arquivo .asm */
  constructor(filename) {
    const source = fs.readFileSync(filename, "utf8");
    this.lines = source
      .split(/\r?\n/)
      .map(cleanLine)
      .filter((line) => line.length > 0);
    this.index = -1;
    this.current = null;
  }

  /** @returns {boolean} ainda há instruções a ler? */
  hasMoreInstructions() {
    return this.index + 1 < this.lines.length;
  }

  /** Avança para a próxima instrução (só chamar se hasMoreInstructions()). */
  advance() {
    this.index += 1;
    this.current = this.lines[this.index];
  }

  /** @returns {"A_INSTRUCTION"|"C_INSTRUCTION"|"L_INSTRUCTION"} */
  instructionType() {
    if (this.current.startsWith("@")) return A_INSTRUCTION;
    if (this.current.startsWith("(")) return L_INSTRUCTION;
    return C_INSTRUCTION;
  }

  /** Para @xxx ou (xxx), retorna "xxx". */
  symbol() {
    if (this.instructionType() === A_INSTRUCTION) {
      return this.current.slice(1);
    }
    return this.current.slice(1, -1); // remove "(" e ")"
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

module.exports = { Parser, cleanLine, A_INSTRUCTION, C_INSTRUCTION, L_INSTRUCTION };
