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

function dest(mnemonic) {
  return DEST[mnemonic];
}

function comp(mnemonic) {
  throw new Error("Code.comp não implementado");
}

function jump(mnemonic) {
  return JUMP[mnemonic];
}

module.exports = { dest, comp, jump };
