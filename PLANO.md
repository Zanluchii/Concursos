# Plano: jogo de estudos para concursos (site/PWA)

Protótipo visual: `prototipo/tela-inicial.html` (imagem: `prototipo/tela-inicial.png`).
Mecânicas inspiradas em apps de idioma e em feeds de vídeo curto, com nome, personagem, cores e telas próprios.

## 1. Identidade
- **Personagem: Capi, uma capivara** (desenho original em SVG). Ela comemora acertos, faz cara de "quase!" nos erros, dorme se você some e **evolui com você**: ganha óculos, mochila, crachá… até o crachá de **servidor aprovado**. Acessórios extras se compram com moedas.
- Cada matéria é um **mundo** com cor e tema próprios:
  | Mundo | Matéria |
  |---|---|
  | 1 · Vale das Palavras | Português |
  | 2 · Ilha dos Enigmas | Raciocínio lógico |
  | 3 · Cidade dos Números | Matemática |
  | 4 · Planeta Digital | Informática |
  | 5 · Fortaleza da Constituição | Direito constitucional |
  | 6 · Torre da Administração | Direito administrativo |
  | 7 · Jardim da Ética | Ética |
  | (futuro) · Porto da Previdência | Direito previdenciário |

## 2. Abas (barra inferior, alcançável com o polegar)
| Aba | Conteúdo |
|---|---|
| **Trilha** (início) | Mapa animado do mundo: fases em caminho sinuoso, baús, Capi ao lado da fase atual, chefão no fim. Botão fixo **"Quanto tempo você tem?"** |
| **Feed** | Cartões em tela cheia deslizando para cima + stories da revisão do dia |
| **Treinar** | Revisão espaçada, flashcards, caderno de erros, testes por matéria e simulados com cronômetro |
| **Missões** | Missões diárias, baús, desafio semanal contra o próprio recorde, meta semanal |
| **Perfil** | Capi e acessórios, nível, conquistas, gráfico de evolução, pontos fracos, configurações (modo escuro, sons, lembrete, exportar/importar) |

## 3. Trilha
- **Teste de nivelamento** curto ao entrar num mundo: se for bem, pula fases já dominadas
- Cada **fase** = um tópico (fácil → difícil): explicação curta → **lição de 8 a 12 exercícios** com barra de progresso → resumo
- **O que errar volta no fim da lição** (a lição só termina quando você acerta tudo)
- **Baús** entre fases (moedas, protetor de sequência, acessório)
- **Chefão** no fim do mundo = simulado do mundo inteiro; vencer libera o próximo mundo
- Fase dominada fica dourada; dá para repetir para fortalecer

### Tipos de exercício
Múltipla escolha · completar a frase · ligar pares · ordenar etapas · verdadeiro ou falso (também no estilo certo/errado da Cebraspe, banca dos últimos concursos do INSS) · encontrar o erro.

Toda questão tem: **correção na hora** (por que a certa está certa e por que cada errada está errada), **"Explique de outro jeito"** (2ª explicação já escrita) e **⚑ "possível erro"**.

## 4. Feed (momentos curtos)
- Tipos de cartão: pergunta, macete, flashcard, mini lição, verdadeiro ou falso
- Ordem: **1º o que venceu na revisão, 2º seus erros, 3º assuntos já estudados**, e um pouco de novidade
- **Stories** no topo: Revisão do dia, Erros, Macetes, Cards
- **A cada 15–20 cartões**: tela de resumo ("você acertou 14, revisou 6 erros, +120 XP") com "continuar" ou "parar por aqui"
- Combo de acertos aparece no topo

## 5. "Quanto tempo você tem?"
- **5 min:** feed com revisões, flashcards e erros
- **15 min:** a próxima fase da trilha (uma lição)
- **30 min ou mais:** escolher lição, teste ou simulado (matérias, nº de questões e tempo)

## 6. Revisão espaçada
Errou → caderno de erros → volta em **1, 7 e 30 dias** (no feed, nos stories e na aba Treinar). Errou de novo → recomeça em 1 dia. Acertou as três → "dominado".

## 7. Gamificação
- **XP e níveis**, com aviso "Falta pouco: 40 XP pro nível 5"
- **Moedas** para acessórios da Capi e protetores de sequência
- **Pontos valem mais em revisões e acertos** do que em passar telas (cartão de macete dá pouco XP; acertar uma revisão de 30 dias dá muito)
- **Sequência de dias com protetor** (1 dia perdido não zera; ganha protetor em baús e missões)
- **Missões diárias** (3 curtas, ex.: "acerte 5 revisões", "faça um combo de 5")
- **Combo de acertos** (multiplicador), **desafio relâmpago** (10 questões em 60 s) e **bônus surpresa** aleatório
- **Conquistas** e **baús**
- **Desafio semanal** contra o seu próprio recorde + **meta semanal flexível** (você escolhe quantos dias por semana)
- **Gráfico de evolução** e **pontos fracos** por tópico
- **Lembrete diário opcional** (notificação do navegador, quando o celular permitir; no iPhone só funciona com o app instalado na tela inicial)

## 8. Visual e sensação
- Colorido, botões "fofos" com sombra que afundam ao toque, barras enchendo, confete, transições curtas
- **Modo escuro**, **sons curtos gerados no próprio código** (sem arquivos de terceiros) com botão de desligar
- Poucos elementos por tela, tudo ao alcance do polegar
- Animações só com CSS e transform/opacity, para rodar liso em celular simples

## 9. Técnico
- HTML + CSS + JavaScript puro; sem login, sem servidor, sem custo
- **PWA:** instalável e funcionando offline após o 1º acesso (menos vídeos)
- **Salva a cada resposta** no navegador; exportar/importar em arquivo
- Imagens e sons: desenhados em SVG/código por mim, sem uso de material de terceiros
- Conteúdo separado do código:
```
index.html  manifest.webmanifest  sw.js
css/  js/ (app, trilha, licao, exercicios, feed, revisao, jogo, capi, sons, armazenamento)
conteudo/
  mundos.js                 ← lista de mundos (novo mundo = 1 linha + 1 pasta)
  portugues/
    01-ortografia.js        ← explicação, explicação alternativa, resumo,
    02-acentuacao.js           exercícios, cartões de feed, flashcards,
    ...                        termo de busca no YouTube
```

## 10. Português (Mundo 1), do mais fácil ao mais difícil
1. Ortografia (s/ss/ç/z, x/ch, g/j, porquês) · 2. Acentuação · 3. Classes de palavras · 🎁 · 4. Interpretação de texto · 5. Sentido das palavras · 6. Pontuação · 🎁 · 7. Concordância nominal · 8. Concordância verbal · 9. Regência · 🎁 · 10. Crase · 11. Colocação pronominal · 12. Coesão e coerência · 🐉 Chefão

## 11. Vídeos
Daqui eu não consigo abrir o YouTube para conferir vídeos. Então cada tópico terá o botão **"Buscar no YouTube"** com a busca pronta. Se no futuro eu conseguir conferir, troco por links diretos.

## 12. Qualidade
- Questões 100% originais
- Legislação (a partir do Mundo 5): lei e artigo citados; o que não for conferido no texto oficial fica marcado **"não conferido"**

## 13. Etapas
1. ✅ Plano + visual da tela inicial → **aguardando aprovação**
2. Protótipo jogável de Português: trilha completa do Mundo 1 navegável, com as primeiras fases jogáveis (todos os 6 tipos de exercício), teste de nivelamento, 10 cartões de feed, Capi, XP/moedas/sequência, PWA
3. Ajustes com o seu retorno → resto do conteúdo e demais mundos
4. Publicação grátis no GitHub Pages (o repositório é público)
