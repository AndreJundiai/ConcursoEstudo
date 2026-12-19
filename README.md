# ConcursoEstudo — TI com foco na Fuvest

Ferramenta de estudo para concursos de TI (Técnico de Informática, Analista de Sistemas/TI da USP e
similares), com foco no estilo da **Fuvest**. Roda 100% no navegador, offline, sem instalação nem login.

## Como usar

1. Baixe o repositório e abra o arquivo `index.html` no navegador (duplo clique).
2. Ou publique no GitHub Pages (Settings → Pages → branch) e acesse pelo celular.

O progresso fica salvo no navegador (localStorage). Use **Dados → Exportar progresso** para fazer backup.

## O que acelera o aprendizado

| Recurso | Por que funciona |
|---|---|
| **Plano de hoje** | Calcula a prioridade de cada tema = peso no edital × seu índice de erro × o quanto falta ver. Você estuda primeiro o que mais rende pontos. |
| **Revisão espaçada** | Questão errada volta em 10 min; acertos voltam em 1, 3–7 dias e depois em intervalos crescentes (algoritmo tipo SM-2). Fixa o conteúdo a longo prazo. |
| **Feedback imediato** | Toda questão tem explicação do gabarito e dos distratores. |
| **Geradores infinitos** | Exercícios novos a cada vez de sub-redes IPv4, conversão de bases e chmod — assuntos de cálculo que só se aprendem repetindo. |
| **Simulado cronometrado** | Sem gabarito durante a prova, questões distribuídas pelos pesos, relatório por tema e correção comentada. |
| **Flashcards** | 62 cartões de portas, siglas, fórmulas, Scrum, ITIL, LGPD etc., também com repetição espaçada. |
| **Caderno de erros** | Lista as questões que mais te derrubam, com botão para refazê-las. |
| **Resumos** | "O que mais cai" de cada um dos 12 temas, em uma página. |
| **Pomodoro** | 25 min de foco / 5 de pausa no topo da tela. |
| **Atalhos de teclado** | `A`–`E` ou `1`–`5` respondem, `Enter` avança, `Espaço` vira o cartão. |

## Conteúdo incluído

- **45 questões REAIS** da prova **Fuvest 2025 · Técnico de Informática USP (Edital RH 061/2025)**, transcritas
  da [prova oficial](https://www.fuvest.br/wp-content/uploads/drh2025-outubro-061-prova-resposta-TIF-tecnicodeinformatica.pdf)
  e corrigidas pelo gabarito oficial (publicado em 13/10/2025), com comentários de estudo. Ficaram de fora as
  questões que dependem de imagens (11, 12, 17, 45, 59) ou de textos longos de terceiros (01–08, 10, 13).
- **Modo "Refazer a prova real"** no Simulado: as 45 questões na ordem e com as alternativas originais.
- **Questão dissertativa 2025** com a resposta esperada e os critérios oficiais.
- **Raio-X da prova** no Painel: quantas questões caíram de cada assunto. Os pesos dos temas foram
  calibrados por ela — nesse cargo, BD, programação e web não caíram.

- **96 questões autorais** no formato da banca (5 alternativas), em 12 temas: Redes, Sistemas
  Operacionais, Banco de Dados/SQL, Algoritmos e Programação, Engenharia de Software/Ágil,
  Segurança, Web, Hardware, Governança/ITIL/Nuvem, LGPD, Raciocínio Lógico e Português.
- **62 flashcards** e **12 resumos**.

> As questões incluídas são de autoria própria para treino, **não são questões oficiais**.
> Ajuste os pesos dos temas no Painel conforme o edital do seu concurso.

## Importar provas anteriores da Fuvest

A Fuvest publica provas e gabaritos dos concursos no próprio site. Transcreva as questões em JSON e
cole em **Dados → Importar**. Elas entram no treino, nos simulados e na revisão espaçada.

```json
[
  {
    "id": "fuvest-2023-tecinfo-q21",
    "tema": "redes",
    "dif": 2,
    "fonte": "Fuvest 2023 — Técnico de Informática",
    "enun": "Enunciado da questão...",
    "alternativas": ["A", "B", "C", "D", "E"],
    "correta": "C",
    "exp": "Explicação (opcional)"
  }
]
```

Temas válidos: `redes so bd prog es seg web hw gov lgpd rl pt`. O campo `correta` aceita letra (A–E)
ou índice (0–4). Um campo `cod` opcional exibe trechos de código/pseudocódigo.

## Estrutura

```
index.html          página única
css/style.css       estilos (tema claro/escuro automático)
js/app.js           painel, treino, revisão espaçada, simulado, flashcards, dados
js/geradores.js     geradores de exercícios infinitos
data/temas.js       temas, pesos e resumos
data/questoes.js    banco de questões
data/flashcards.js  flashcards
```

Para adicionar questões permanentemente, edite `data/questoes.js` (a alternativa correta é sempre a
primeira da lista `alt`; a ordem é embaralhada na tela).
