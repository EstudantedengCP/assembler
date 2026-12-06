# Assembler — Montador Hack

Montador que traduz programas em Assembly Hack (`.asm`) para código de máquina binário (`.hack`), executável no CPU Emulator do Nand2Tetris.

## 👥 Integrantes

| Nome | Matrícula |
|---|---|
| José Augusto Santos Lopes | _preencher_ |
| Lucas _sobrenome_ | _preencher_ |

## 🛠 Linguagem

- **JavaScript (Node.js)**, versão _preencher (`node --version`)_
- Justificativa: mesma linguagem do VMTranslator, o que permitiu reaproveitar o ambiente e as convenções do projeto anterior.

## 📁 Estrutura

```
assembler/
├── assembler                  # executável: ./assembler Prog.asm
├── src/
│   ├── parser/Parser.js       # leitura e decomposição das instruções
│   ├── code/Code.js           # tabelas comp, dest e jump
│   ├── symbol_table/SymbolTable.js
│   └── main/main.js           # orquestração (duas passagens)
└── test/                      # testes unitários (node --test)
```

## ▶️ Build e execução

Não há etapa de build. Requer Node.js 18 ou superior.

```bash
chmod +x assembler                # só na primeira vez (Linux/macOS)
./assembler caminho/Prog.asm      # gera caminho/Prog.hack
# ou, em qualquer sistema:
node assembler caminho/Prog.asm
```

Testes unitários:

```bash
npm test
```

## ✅ Resultados dos testes

| Etapa | Programa | Idêntico à referência (`diff`) | CPU Emulator |
|---|---|---|---|
| 1 | Add | ⏳ | ⏳ |
| 1 | MaxL | ⏳ | ⏳ |
| 1 | RectL | ⏳ | ⏳ |
| 1 | PongL | ⏳ | ⏳ |
| 2 | Max | ⏳ | ⏳ |
| 2 | Rect | ⏳ | ⏳ |
| 2 | Pong | ⏳ | ⏳ |

## 🎥 Vídeo de Apresentação

_link do vídeo_
