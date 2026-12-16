# Capi Concursos

Jogo de estudos para concursos públicos, feito como site (PWA): trilha com fases, feed de cartões, revisão espaçada, flashcards, caderno de erros, simulados com cronômetro e a Capi, uma capivara que evolui com você.

- HTML, CSS e JavaScript puros, sem login, sem servidor e sem custo.
- Funciona sem internet depois do primeiro acesso e pode ser instalado no celular.
- O progresso fica salvo no navegador a cada resposta (com exportar e importar em Perfil › Ajustes).

## Como abrir no computador

Precisa de um servidor simples (por causa do modo offline). Na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Onde fica cada coisa

| Pasta/arquivo | O que é |
|---|---|
| `conteudo/mundos.js` | Lista de matérias (mundos) e tópicos, na ordem da trilha |
| `conteudo/portugues/` | Um arquivo por tópico, mais o teste de nível e os cartões do feed |
| `js/` | O código do jogo |
| `css/estilo.css` | O visual (modo escuro é o padrão) |
| `sw.js` | Modo sem internet. **Ao publicar uma versão nova, aumente `VERSAO`** |
| `PLANO.md` | Plano do projeto |
| `prototipo/` | Protótipo visual da primeira etapa |

## Como adicionar conteúdo

1. Copie `conteudo/portugues/01-ortografia.js` e troque os textos. O topo do arquivo explica cada tipo de exercício.
2. Em `conteudo/mundos.js`, coloque o caminho do arquivo no tópico (`arquivo: 'portugues/04-interpretacao.js'`).
3. Para uma matéria nova (ex.: direito previdenciário), adicione um mundo na lista e crie a pasta dele.

Questões originais, escritas para este app. Em legislação, cada questão cita lei e artigo; o que não foi conferido no texto oficial fica marcado como "não conferido".
