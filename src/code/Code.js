// Code: traduz os mnemônicos de uma C-instruction em bits.
// Funções puras de tabela (ver tabelas no fim do enunciado).
// Responsável: Lucas
//
// Atenção: aceitar "DM" e "ADM" como sinônimos de "MD" e "AMD".

/**
 * @param {string} mnemonic ex.: "MD" ou "" (nenhum)
 * @returns {string} 3 bits, ex.: "011"
 */
function dest(mnemonic) {
  throw new Error("Code.dest não implementado");
}

/**
 * @param {string} mnemonic ex.: "D+1" ou "M+1"
 * @returns {string} 7 bits (a + cccccc), ex.: "0011111"
 */
function comp(mnemonic) {
  throw new Error("Code.comp não implementado");
}

/**
 * @param {string} mnemonic ex.: "JGT" ou "" (nenhum)
 * @returns {string} 3 bits, ex.: "001"
 */
function jump(mnemonic) {
  throw new Error("Code.jump não implementado");
}

module.exports = { dest, comp, jump };
