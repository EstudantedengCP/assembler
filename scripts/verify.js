const fs = require("fs");
const path = require("path");
const { assemble } = require("../src/main/main");

const ROOT = path.join(__dirname, "..", "projects", "06");

const PROGRAMS = [
  "add/Add",
  "max/Max",
  "max/MaxL",
  "rect/Rect",
  "rect/RectL",
  "pong/Pong",
  "pong/PongL",
];

const PAIRS = [
  ["max/Max", "max/MaxL"],
  ["rect/Rect", "rect/RectL"],
  ["pong/Pong", "pong/PongL"],
];

function readLines(file) {
  return fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n").replace(/\n+$/, "").split("\n");
}

function compare(fileA, fileB) {
  const a = readLines(fileA);
  const b = readLines(fileB);
  const length = Math.max(a.length, b.length);
  for (let i = 0; i < length; i++) {
    if (a[i] !== b[i]) {
      return { ok: false, lines: a.length, detail: `linha ${i + 1}: ${a[i] ?? "(fim)"} ≠ ${b[i] ?? "(fim)"}` };
    }
  }
  return { ok: true, lines: a.length, detail: "" };
}

function hackOf(program) {
  return path.join(ROOT, `${program}.hack`);
}

function nameOf(program) {
  return path.basename(program);
}

function row(label, result) {
  const mark = result.ok ? "✅" : "❌";
  const info = result.ok ? `${result.lines} linhas iguais` : result.detail;
  return `${mark}  ${label.padEnd(26)} ${info}`;
}

function main() {
  if (!fs.existsSync(ROOT)) {
    console.error(`Pasta não encontrada: ${ROOT}`);
    process.exit(1);
  }

  let failures = 0;

  console.log("Montador × referência oficial");
  console.log("-".repeat(60));
  for (const program of PROGRAMS) {
    const asm = path.join(ROOT, `${program}.asm`);
    const reference = path.join(ROOT, `${program}_referencia.hack`);
    let result;
    try {
      assemble(asm);
      result = compare(hackOf(program), reference);
    } catch (err) {
      result = { ok: false, detail: `erro: ${err.message}` };
    }
    if (!result.ok) failures++;
    console.log(row(`${nameOf(program)}.hack`, result));
  }

  console.log();
  console.log("Com símbolos × sem símbolos");
  console.log("-".repeat(60));
  for (const [withSymbols, withoutSymbols] of PAIRS) {
    let result;
    try {
      result = compare(hackOf(withSymbols), hackOf(withoutSymbols));
    } catch (err) {
      result = { ok: false, detail: `erro: ${err.message}` };
    }
    if (!result.ok) failures++;
    console.log(row(`${nameOf(withSymbols)} × ${nameOf(withoutSymbols)}`, result));
  }

  console.log();
  const total = PROGRAMS.length + PAIRS.length;
  console.log(failures === 0 ? `Tudo certo: ${total} de ${total} comparações iguais.` : `${failures} de ${total} comparações falharam.`);
  process.exit(failures === 0 ? 0 : 1);
}

main();
