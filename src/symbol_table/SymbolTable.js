const PREDEFINED = {
  SP: 0,
  LCL: 1,
  ARG: 2,
  THIS: 3,
  THAT: 4,
  SCREEN: 16384,
  KBD: 24576,
};

class SymbolTable {
  constructor() {
    this.table = new Map();
    for (let i = 0; i <= 15; i++) {
      this.table.set(`R${i}`, i);
    }
    for (const [symbol, address] of Object.entries(PREDEFINED)) {
      this.table.set(symbol, address);
    }
  }

  addEntry(symbol, address) {
    throw new Error("SymbolTable.addEntry não implementado");
  }

  contains(symbol) {
    return this.table.has(symbol);
  }

  getAddress(symbol) {
    if (!this.table.has(symbol)) {
      throw new Error(`Símbolo não encontrado: ${symbol}`);
    }
    return this.table.get(symbol);
  }
}

module.exports = { SymbolTable };
