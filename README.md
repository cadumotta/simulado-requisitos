# Simulado - Requisitos de Software

Simulador de prova para a disciplina **Requisitos de Software** (UnB - Engenharia de Software), baseado no livro do Prof. George Marsicano.

🔗 **Online:** https://cadumotta.github.io/simulado-requisitos/

## Unidades disponíveis

- **Unidade 2** — Caps 6, 7, 8 e 9 · 40 questões sorteadas de um banco de ~67
- **Unidade 3** — Caps 10 e 11 · 30 questões sorteadas de um banco de ~43

## Como usar

Basta abrir o `index.html` no navegador. Sem dependências, sem build.

```bash
open index.html   # macOS
# ou só dar duplo clique
```

## Funcionamento

- Questões sorteadas aleatoriamente do banco da unidade escolhida
- Bancos montados a partir das provas oficiais do Aprender3 (UnB), complementados com questões próprias baseadas no livro
- Dois tipos: **múltipla escolha** (uma ou mais corretas) e **associação** (matching)
- Pontuação proporcional, no estilo Moodle/Aprender3:
  - Múltipla: `max(0, (corretas_marcadas - incorretas_marcadas) / total_corretas)`
  - Associação: `acertos / total_pares`
- Ao final, todas as questões aparecem corrigidas com indicação visual:
  - ✓ verde: opção correta que você marcou
  - ✗ vermelho: opção errada que você marcou
  - ! amarelo: opção correta que você deixou de marcar

## Estrutura

```
.
├── index.html      # estrutura das telas
├── styles.css      # estilo
├── questions.js    # banco de questões
└── script.js       # lógica do simulado
```

## Editando o banco

As questões ficam em `questions.js` como um array de objetos. Para adicionar mais:

```js
{
  id: 68,
  type: "multi",            // ou "match"
  text: "Enunciado...",
  options: ["A", "B", "C"], // para "multi"
  correct: [0, 2]           // índices corretos
}
```

Para matching:

```js
{
  id: 69,
  type: "match",
  text: "Associe...",
  pairs: [
    { left: "Item 1", correctRight: "Categoria A" },
    { left: "Item 2", correctRight: "Categoria B" }
  ]
}
```
