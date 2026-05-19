# Simulado - Requisitos de Software

Simulador de prova para a disciplina **Requisitos de Software** (UnB - Engenharia de Software), cobrindo principalmente os **capítulos 6, 7, 8 e 9** do livro do Prof. George Marsicano.

## Como usar

Basta abrir o `index.html` no navegador. Sem dependências, sem build.

```bash
open index.html   # macOS
# ou só dar duplo clique
```

## Funcionamento

- 40 questões selecionadas aleatoriamente de um banco com ~67 questões
- Banco montado a partir de duas provas anteriores do Aprender3 (UnB)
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
