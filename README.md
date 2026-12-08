# Assembler — Montador Hack

Montador que traduz programas em Assembly Hack (`.asm`) para código de máquina binário (`.hack`), executável no CPU Emulator do Nand2Tetris.

## 👥 Integrantes

| Nome | Matrícula |
|---|---|
| José Augusto Santos Lopes | 20260060115 |
| Lucas Emanoel Amaral Gomes | 20250071250 |

## 🛠 Linguagem

- **JavaScript (Node.js)**, versão v26.13.1 (`node --version`)_
- Sem dependências externas: só módulos nativos do Node (`fs`, `path`, `node:test`).
- Justificativa: mesma linguagem do VMTranslator, o que permitiu reaproveitar o ambiente e as convenções do projeto anterior.

## 📁 Estrutura

```
assembler/
├── assembler                        # executável: ./assembler Prog.asm
├── src/
│   ├── parser/Parser.js             # lê o .asm e decompõe as instruções
│   ├── code/Code.js                 # tabelas comp, dest e jump
│   ├── symbol_table/SymbolTable.js  # símbolos pré-definidos, rótulos e variáveis
│   └── main/main.js                 # orquestração em duas passagens
└── test/                            # testes unitários e de integração (node --test)
```

## ⚙️ Como funciona

```
Prog.asm ──► Parser ──► 1ª passagem: rótulos (XXX) → SymbolTable
                    └─► 2ª passagem: @xxx resolvido pela SymbolTable
                                     dest/comp/jump traduzidos pelo Code
                                     ──► Prog.hack
```

1. **Primeira passagem:** percorre o programa contando só as instruções A e C. Cada rótulo `(XXX)` é registrado com o endereço da próxima instrução. Nenhum código é gerado.
2. **Segunda passagem:** gera uma linha de 16 bits por instrução. Em `@xxx`, se `xxx` é número, usa o número; se já está na tabela (pré-definido ou rótulo), usa o endereço dela; senão é uma variável nova e recebe o próximo endereço livre a partir de 16.

A primeira passagem é o que permite usar um rótulo antes de declará-lo (`@END ... (END)`).

## ▶️ Build e execução

Não há etapa de build. Requer Node.js 18 ou superior.

```bash
chmod +x assembler                # só na primeira vez (Linux/macOS)
./assembler caminho/Prog.asm      # gera caminho/Prog.hack
# ou, em qualquer sistema (inclusive Windows):
node assembler caminho/Prog.asm
```

Exemplo:

```bash
$ ./assembler projects/06/add/Add.asm
Gerado: projects/06/add/Add.hack

$ cat projects/06/add/Add.hack
0000000000000010
1110110000010000
0000000000000011
1110000010010000
0000000000000000
1110001100001000
```

Erros são informados sem gerar arquivo:

```bash
$ ./assembler Prog.asm
Erro: Valor fora do intervalo de 15 bits: 40000
```

## 🧪 Testes

```bash
npm test
```

- `test/parser.test.js`: limpeza de comentários e espaços (inclusive CRLF), tipos de instrução e decomposição de C-instructions.
- `test/main.test.js`: Max e Rect com símbolos geram o mesmo código das versões L, rótulos usados antes da declaração, alocação de variáveis e símbolos pré-definidos.

## ✅ Resultados dos testes

| Etapa | Programa | Idêntico à referência (`diff`) | CPU Emulator |
|---|---|---|---|
| 1 | Add | ✅ | ⏳ |
| 1 | MaxL | ✅ | ⏳ |
| 1 | RectL | ✅ | ⏳ |
| 1 | PongL | ✅ | ⏳ |
| 2 | Max | ✅ | ⏳ |
| 2 | Rect | ✅ | ⏳ |
| 2 | Pong | ✅ | ⏳ |

A coluna `diff` vem do `npm run verify`, que compara linha a linha cada `.hack` gerado com o `Prog_referencia.hack` do Assembler oficial do Nand2Tetris e também confere Max × MaxL, Rect × RectL e Pong × PongL (10 de 10 comparações iguais).

## 🎥 Vídeo de Apresentação

[Assistir no Google Drive](https://drive.google.com/file/d/12F0C-sfSLVsSTGDQMpAoAfMxmZdISMwT/view?usp=drive_link)


