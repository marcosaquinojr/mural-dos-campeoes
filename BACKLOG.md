# Mural dos Campeões · Temporada 2026

**Ponto de retomada em 11/12/2026.** Marcos aprovou a composição visual da prévia. Os quatro resultados estão confirmados e o símbolo da Copa Ça-vá já foi recebido. A primeira versão local está implementada em HTML, CSS e JavaScript. Abra [index.html](index.html) em um navegador. A tela inicial mostra a conquista mais recente, Copa Ça-vá. Os escudos oficiais das quatro equipes já estão no mural. Vinícius já aparece de braços cruzados, como na prévia. Faltam as fotos de Igor e Francisco.

## Objetivo e decisões

Criar uma tela interativa em português do Brasil, em paisagem 16:9, com a sensação de seleção de personagens de um jogo de futebol. Cada participante aparece como técnico da equipe que comandou. O mural tem **quatro seleções, uma por conquista**. Francisco aparece em duas, uma pelo Brentford e outra por Marrocos. Marcos decidiu seguir sem vídeo.

A [prévia aprovada](assets/previa-layout.png) mostra a composição. “Rafa Lima”, “Serra FC” e as miniaturas daquela imagem são exemplos fictícios. Usar os dados abaixo e as fotos reais na versão final.

## Conteúdo pronto para as quatro telas

| Ordem | Competição | Período em 2026 | Técnico | Equipe |
|---|---|---|---|---|
| 01 | Copa Gegê | 1 a 4 de abril | Igor | Paris Saint-Germain |
| 02 | Gegê League | 4 de julho a 20 de agosto | Francisco | Brentford |
| 03 | Copa Tio Armênio | 26 de agosto a 23 de setembro | Francisco | Seleção de Marrocos |
| 04 | Copa Ça-vá | 1º de outubro a 11 de dezembro | Vinícius | Manchester United |

**01 · Copa Gegê.** Igor abriu a temporada com o primeiro título do ano. No comando do Paris Saint-Germain, somou 19 pontos e terminou a liga em primeiro lugar.

**02 · Gegê League.** Francisco levou o Brentford ao título com 33 pontos. Foi a competição mais longa da temporada, com 84 partidas e 430 gols.

**03 · Copa Tio Armênio.** Francisco conquistou sua segunda taça seguida, desta vez à frente da seleção de Marrocos. Depois da fase de grupos e do mata-mata, fechou a campanha com um 5 a 0 na final.

**04 · Copa Ça-vá.** Vinícius encerrou a temporada com a taça pelo Manchester United. Venceu os dois jogos da final, por 4 a 3 na ida e 4 a 2 na volta, e garantiu o título com 8 a 5 no agregado.

Dados conferidos na [Retrospectiva 2026 da ResenhaBET](https://resenha-bet.vercel.app/retrospectiva-2026/#campeoes).

## Composição e navegação

- **Centro.** Retrato reconhecível do técnico, da cintura para cima, com roupa de treinador. Manter altura dos olhos e escala semelhantes nas quatro telas.
- **Esquerda.** Nome da competição, técnico em destaque, período e resumo. Na Copa Ça-vá, colocar o [símbolo enviado por Marcos](assets/copa-ca-va-2026.png) junto ao nome da competição.
- **Direita.** Escudo e nome da equipe. Na Copa Tio Armênio, usar a identificação da seleção de Marrocos.
- **Fundo.** Estádio desfocado, base escura, texto claro e detalhes dourados. O numeral romano ao fundo identifica a ordem da conquista. A iluminação pode acompanhar as cores da equipe.
- **Rodapé.** Quatro miniaturas em ordem cronológica. A ativa aparece em cores com sublinhado dourado. Usar os nomes das competições para distinguir as duas conquistas de Francisco.
- **Troca.** Setas laterais, clique ou toque na miniatura, teclas ← e → e gesto horizontal. Trocar retrato, textos, símbolo, equipe, iluminação e miniatura ativa juntos. Manter título e rodapé na mesma posição. A transição original era de cerca de 350 ms. Em validação: a sequência de entrada descrita em “Estado da implementação”.

## Inventário de assets

| Material | Situação e uso |
|---|---|
| Prévia em PNG | Incluída em `assets/previa-layout.png`. Referência de composição. |
| Símbolo da Copa Ça-vá 2026 | Original incluído em `assets/copa-ca-va-2026.png`. Exclusivo da quarta tela. |
| Vinícius · Copa Ça-vá | [Foto original](assets/vinicius-original.jpeg) e [primeiro retrato de técnico](assets/vinicius-tecnico.png), guardado só como histórico. Em uso: [retrato de braços cruzados](assets/vinicius-bracos-cruzados.png), PNG transparente. |
| Fotos de Igor e Francisco | A receber de Marcos. A foto de Francisco pode servir para suas duas conquistas. |
| Escudos das quatro equipes | Oficiais, em SVG, em `assets/escudos/` (`psg`, `brentford`, `marrocos-frmf`, `manchester-united`). Baixados da Wikipédia em 11/12/2026. Marrocos usa o escudo da Federação Real Marroquina (FRMF). |
| Símbolos das outras três competições | Ainda não fornecidos. O nome da competição é suficiente para a primeira versão. |

## Backlog em ordem de execução

- [x] **01 · Definir a composição.** Prévia aprovada e incluída no pacote.
- [x] **02 · Conferir o conteúdo.** Quatro conquistas ordenadas, com equipe, período e resumo.
- [x] **03 · Guardar o símbolo recebido.** Original da Copa Ça-vá incluído.
- [ ] **04 · Organizar as fotos e os escudos.** Escudos concluídos. Faltam as fotos de Igor e Francisco. Salvar os originais em `assets/`, identificar a pessoa ou equipe no nome do arquivo e atualizar o inventário. Preservar os originais ao preparar recortes.
- [x] **05 · Montar os registros.** Criar uma lista ordenada com identificador por conquista, técnico, competição, período, equipe, resumo e caminhos de imagens. As duas entradas de Francisco podem compartilhar a foto de origem. Cada uma precisa manter sua própria equipe e seu próprio resumo.
- [ ] **06 · Montar uma tela completa.** Começar pela Copa Ça-vá para validar a posição dos dois símbolos, o espaço para o resumo e a escala do retrato. Usar os mesmos componentes nas demais telas. O esqueleto pode ser implementado enquanto as fotos chegam.
- [x] **07 · Ligar a navegação.** Usar uma única seleção ativa para atualizar a tela inteira. Tratar setas, miniaturas, teclado e gesto. Padrão sugerido para as pontas do carrossel: avançar da quarta para a primeira e voltar da primeira para a quarta.
- [x] **08 · Validar as quatro conquistas.** Percorrer as quatro telas nos dois sentidos. Conferir especialmente Brentford → Marrocos, mantendo Francisco em destaque, e Marrocos → Manchester United, exibindo Vinícius e o símbolo da Ça-vá. Testar cliques rápidos para detectar mistura de dados.
- [x] **09 · Revisar em paisagem.** Verificar em 1920 × 1080 e em uma tela menor em paisagem se o retrato, os nomes, os resumos e as miniaturas cabem sem sobreposição. Confirmar que o mural funciona com teclado e que a conquista ativa é identificável.
- [ ] **10 · Entregar para revisão.** Registrar como abrir o mural, os arquivos usados e as pendências reais. Commit, push, criação de remote e deploy dependem de autorização explícita de Marcos.

## Estado da implementação

- [index.html](index.html) é o ponto de entrada. [mural.js](mural.js) contém os registros e controla a seleção. [mural.css](mural.css) define a composição.
- O fundo de estádio está em `assets/estadio.jpg`. Vinícius usa o retrato fornecido. As telas de Igor e Francisco usam iniciais provisórias.
- Cada registro em `mural.js` aceita `foto` (retrato PNG transparente) e `escudo` (imagem da equipe). Sem `foto`, aparece a inicial do técnico. Sem `escudo`, aparece a `sigla` em um escudo genérico. Para integrar uma foto nova, salve o arquivo em `assets/` e preencha `foto` nos registros correspondentes. As duas entradas de Francisco usam o mesmo arquivo.
- **Animações de entrada (em validação com Marcos, 11/12/2026).** Adaptadas em JS puro a partir do componente React “Elias”, sem React nem bibliotecas. A foto é revelada da base para o topo, sempre opaca, partindo de uma escala de 106%. O nome do técnico sobe letra por letra dentro de uma máscara, com kerning corrigido. Competição, período e equipe entram como linhas “escritas”. A linha dourada do período é desenhada da esquerda para a direita, e o escudo cresce até o tamanho final. Cada troca leva menos de 1,2 s, e a primeira tela abre 1,6× mais devagar. Com mouse, o retrato acompanha o cursor e o numeral se desloca para o lado oposto. Com “reduzir movimento” ativado, nada anima. Ficaram de fora o holofote com o cursor, o filtro de duas cores e a abertura de tela. A função `animar()` em `mural.js` concentra os tempos.
- **Tela de abertura e som (11/12/2026).** Os navegadores bloqueiam som antes de um gesto do visitante. Por isso o mural abre com uma tela “Press Start”, e o clique ou a tecla nessa tela libera a música. O mural sempre abre na conquista mais recente. Enquanto a página, as fontes e o retrato carregam, a tela de abertura mostra o loader de três formas (círculo, triângulo e quadrado), adaptado em CSS puro de um componente React. Os loaders ficam no mínimo 0,9 s na tela e depois dão lugar ao convite para começar. Um efeito sonoro de troca de tela foi testado e removido a pedido de Marcos. O botão de som mostra um disco de vinil que gira enquanto a música toca. As setas laterais são chevrons finos que acendem em dourado.
- **Trilha de fundo.** O mural toca músicas de trilhas do FIFA em sequência e mostra um toast “Tocando agora” no início de cada faixa. O botão ♪ Som, no cabeçalho, liga e desliga o áudio. Os arquivos **não estão incluídos**, porque são músicas protegidas por direitos autorais. Coloque seus MP3 em `assets/musicas/` com estes nomes, nesta ordem: `ruby.mp3` (Kaiser Chiefs, primeira faixa a pedido de Marcos), `song-2.mp3` (Blur, FIFA 98), `the-rockafeller-skank.mp3` (Fatboy Slim, FIFA 99), `club-foot.mp3` (Kasabian, FIFA 05) e `the-nights.mp3` (Avicii, FIFA 15). Em 11/12/2026, só `ruby.mp3` está na pasta, enviada por Marcos. Faixas ausentes são puladas. Sem nenhum arquivo, o botão não aparece. Para trocar a lista, edite `trilha` no fim de `mural.js`. O navegador só libera o som depois do primeiro clique ou tecla.
- **Ideia em avaliação:** usar como fundo o estádio de cada equipe (Parc des Princes, Gtech Community Stadium, Stade Prince Moulay Abdellah e Old Trafford) no lugar do estádio genérico.
- **Tipografia (11/12/2026).** Os títulos usam Barlow Condensed (700, 800 e 900) e o texto corrido usa Barlow (400, 600 e 700). As fontes ficam embutidas em `assets/fontes/`, sob licença OFL (`OFL.txt` na mesma pasta), e não dependem de internet. O mural espera a fonte do título carregar, até no máximo 1,5 s, antes de montar o nome letra por letra.
- **Holofote (em validação).** Com mouse, um círculo segue o cursor e, dentro dele, o nome do técnico e o da equipe viram só contorno dourado. É uma adaptação do componente “Elias”, sem a foto em duas cores. O raio é de 0,6 vez o tamanho da fonte do nome e abre e fecha suavemente. Em telas de toque e com “reduzir movimento”, o efeito fica desligado.
- **Paleta (11/12/2026).** Marcos trocou o verde por preto. Os fundos são pretos neutros, o estádio fica em preto e branco (`background-blend-mode: luminosity`) e a única cor do fundo é a luz da equipe. O dourado e o marfim continuam.
- **Publicado na Vercel (11/12/2026), com OK do Marcos:** https://mural-dos-campeoes.vercel.app, no projeto `mural-dos-campeoes` da conta pessoal (`marcosaknos-projects`). Para republicar, rode `vercel deploy --prod --yes --project mural-dos-campeoes --scope marcosaknos-projects` na pasta. O `.vercelignore` deixa de fora o BACKLOG, a foto original de Vinícius, a prévia e o retrato antigo. A URL é pública. Em 11/12/2026 foi republicado com a fonte nova, o holofote e a trilha. Marcos decidiu incluir `ruby.mp3` no site público, então a faixa pode ser baixada por quem tiver o link.
- **Git.** Primeiro commit local feito em 11/12/2026 (`fa69e12`), sem remote. Os MP3 ficam fora do git (`.gitignore`).
- **Ver em localhost:** na pasta do projeto, rode `python3 -m http.server 4173 --bind 127.0.0.1` e abra http://127.0.0.1:4173/.
- Navegação circular verificada no Chrome por setas, teclas, miniaturas e gesto horizontal. As quatro conquistas foram verificadas em 1920 × 1080, 844 × 390 e 390 × 844.
- Próxima etapa visual: integrar as fotos de Igor e Francisco e revisar o mural com Marcos.

## Como continuar em outra ferramenta

Envie a pasta inteira ou o ZIP para a outra IA e use o pedido abaixo. A versão atual usa HTML, CSS e JavaScript puro e funciona diretamente pelo arquivo index.html, inclusive offline.

> Continue o Mural dos Campeões a partir deste Markdown e dos arquivos da pasta assets. Leia o inventário, abra a prévia aprovada e retome o primeiro item pendente que puder executar. Use os quatro registros e os resumos fornecidos. Se faltarem fotos ou escudos, mantenha os espaços identificados durante a montagem. Atualize o checklist, o inventário e o ponto de retomada a cada etapa concluída. Mantenha o mural separado do projeto de arquitetura da Lorena.
