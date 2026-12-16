# Plano do site de estudos para concursos

Protótipo da tela inicial: `prototipo/tela-inicial.html` (imagem em `prototipo/tela-inicial.png`).

## 1. Telas (barra inferior com 5 botões, alcançáveis com o polegar)
| Tela | O que tem |
|---|---|
| **Início** | "Quanto tempo você tem?" (5 / 15 / 30+ min), missão do dia, meta da semana, itens para revisar hoje, "continuar de onde parei" |
| **Mapa** | Mapa de fases por matéria: cada tópico é uma fase (🔒 bloqueada, ▶ em andamento, ⭐ dominada). Teste inicial curto por matéria define onde você começa |
| **Revisar** | Revisão espaçada do dia, flashcards, caderno de erros |
| **Progresso** | Nível, pontos, conquistas, sequência, gráfico de evolução, pontos fracos |
| **Mais** | Simulado com cronômetro, testes por matéria, modo escuro, exportar/importar progresso, questões marcadas com possível erro |

## 2. Como a sessão é montada
- **5 min:** revisão do que voltou hoje (erros de 1/7/30 dias) + flashcards
- **15 min:** 1 lição curta (5–10 min) + 5–6 perguntas + 2–3 revisões
- **30 min ou mais:** você escolhe: lição + perguntas, teste de uma matéria ou simulado (matérias, nº de questões e tempo à sua escolha)
- O app escolhe o assunto: primeiro o que está para revisar, depois o próximo tópico do mapa, priorizando pontos fracos. Dá para trocar a matéria.

## 3. Cada tópico
1. Lição de 5–10 min, em "telas" curtas: explicação simples, exemplo do dia a dia, esquema visual ou tabela, macete
2. Botão **"Explique de outro jeito"** (segunda explicação já escrita)
3. Perguntas logo depois, com explicação de **por que a certa está certa e por que cada errada está errada**
4. Resumo de revisão no final
5. Vídeos: botão "Buscar no YouTube" com a busca pronta (só coloco link direto de vídeo que eu conseguir abrir e conferir)
6. Botão ⚑ "possível erro" em toda questão

Formatos de questão: múltipla escolha (A–E, comum em prefeituras) e certo/errado (estilo Cebraspe, banca dos últimos concursos do INSS).

## 4. Revisão espaçada e caderno de erros
- Errou → entra no caderno de erros e volta em **1 dia → 7 dias → 30 dias**
- Errou de novo na revisão → recomeça em 1 dia. Acertou nas três → "dominado"
- Flashcards seguem a mesma lógica

## 5. Motivação
- **Missão do dia** curta (ex.: "acerte 5 questões de crase"), ajustada ao seu histórico
- **Pontos** por resposta e lição; **níveis** (Iniciante → Aprendiz → … → Aprovado); **conquistas**
- **Sequência de dias sem castigo:** 1 "dia de folga" por semana não quebra a sequência, e se quebrar ela não some: fica guardado o recorde e o total de dias estudados
- **Meta semanal flexível:** você escolhe quantos dias por semana (ex.: 4 de 7), não quais
- Comemoração (confete leve) ao concluir missão, meta e fase

## 6. Técnico
- HTML + CSS + JavaScript puro, sem login, sem servidor, sem custo
- **PWA:** instala no celular e funciona sem internet depois do 1º acesso (menos vídeos)
- Salva no navegador **a cada resposta**; exportar/importar progresso em arquivo
- Conteúdo separado do código, um arquivo por tópico:
```
index.html  manifest.webmanifest  sw.js
css/        estilo.css
js/         app.js, sessao.js, revisao.js, quiz.js, jogo.js, armazenamento.js
conteudo/
  materias.js                ← lista de matérias (adicionar uma = 1 linha + 1 pasta)
  portugues/
    01-ortografia.js  02-acentuacao.js ...
```
Cada arquivo de tópico traz: lição, explicação alternativa, resumo, questões, flashcards e termo de busca do vídeo.

## 7. Português (primeira entrega), do mais fácil ao mais difícil
1. Ortografia (s/ss/ç/z, x/ch, g/j, porquês)
2. Acentuação gráfica
3. Classes de palavras
4. Interpretação de texto
5. Sinônimos, antônimos e sentido das palavras
6. Pontuação (com foco na vírgula)
7. Concordância nominal
8. Concordância verbal
9. Regência verbal e nominal
10. Crase
11. Colocação pronominal
12. Coesão e coerência

Meta: ~12 lições, ~150 questões originais, ~100 flashcards, teste inicial de ~10 questões.

## 8. Qualidade
- Todas as questões escritas do zero; nada copiado de provas ou material pago
- Legislação (fase 3): cito lei e artigo; o que eu não conseguir conferir no texto oficial fica marcado como **"não conferido"**

## 9. Etapas
1. ✅ Plano e visual da tela inicial (este arquivo) → **aguardando aprovação**
2. Versão completa com Português
3. Ajustes com base no seu teste → demais matérias (raciocínio lógico, matemática, informática, dir. constitucional, dir. administrativo, ética)
4. Publicação grátis no GitHub Pages (o repositório já é público, então dá para publicar sem custo)
