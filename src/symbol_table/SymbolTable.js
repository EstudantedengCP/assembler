// SymbolTable: associa símbolos (rótulos, variáveis, pré-definidos)
// a endereços.
// Responsável: Lucas
//
// Pré-definidos: R0–R15 = 0–15; SP=0, LCL=1, ARG=2, THIS=3, THAT=4;
// SCREEN=16384; KBD=24576.

class SymbolTable {
  /** Cria a tabela já com os símbolos pré-definidos. */
  constructor() {
    // TODO: preencher com os pré-definidos
    this.table = new Map();
  }

  /** @param {string} symbol @param {number} address */
  addEntry(symbol, address) {
    throw new Error("SymbolTable.addEntry não implementado");
  }

  /** @param {string} symbol @returns {boolean} */
  contains(symbol) {
    throw new Error("SymbolTable.contains não implementado");
  }

  /** @param {string} symbol @returns {number} */
  getAddress(symbol) {
    throw new Error("SymbolTable.getAddress não implementado");
  }
}

module.exports = { SymbolTable };
