# Status do projeto

## Atualização — 27/08/2026 — Cases de aplicativos na Home

### Concluído

- O segundo projeto da seção “Tecnologia que já saiu do papel” passou a destacar aplicativos para o negócio.
- Incluídos prints do Leidy Cleaner e do Avant Saúde, com dimensões, carregamento lazy e textos alternativos.
- Adicionado link direto da Home para `/aplicativos-plataformas/`.
- Confirmada a seção de cases de aplicativos e plataformas na página específica, com os dois projetos e seus prints.

**Validação:** estrutura, ordem dos projetos, assets referenciados e diagnóstico do editor aprovados.

## Atualização — 25/08/2026 — Auditoria técnica de SEO

### Concluído

- Auditoria dos cinco HTML executáveis realizada.
- Home e quatro páginas de solução liberadas para indexação, com titles, descriptions, canonicals, Open Graph e Twitter Cards próprios.
- Implementados `Organization`, `WebSite`, `FAQPage` e `Service` com dados reais do site.
- Criados `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html` e `SEO_AUDIT.md`.
- Sitemap limitado às cinco rotas implementadas, usando URLs absolutas e limpas.

### Pendências

- Imagem Open Graph dedicada em 1200x630 e favicons dedicados.
- Aprovação editorial final dos cases e configuração do Google Search Console.

**Situação:** SEO técnico da superfície publicada preparado; publicação final continua condicionada aos insumos e à homologação da Fase 7.

## Atualização — 23/08/2026 — Revisão premium e comercial da Home

### Concluído

- Home reorganizada para priorizar evidência visual e projetos reais.
- Hero conceitual anterior restaurado após revisão visual; screenshots reais permanecem nas seções de projetos.
- Faixa de prova adicionada com cinco projetos presentes nos assets.
- Dores simplificadas de cinco para quatro e apresentadas sem excesso de cards.
- Três cases tecnológicos transformados em seções editoriais com screenshots reais.
- “Da planilha ao sistema” redesenhado como fluxo visual comparativo.
- Processo simplificado para Descoberta, Planejamento, Desenvolvimento e Implantação & Evolução.
- Desenvolvimento Web passou a mostrar o portal Entre um Lugar e Outro e o site PrintGráfik em desktop/mobile.
- Seção do fundador removida posteriormente por decisão editorial de 24/08/2026.
- Estrutura de depoimentos preparada para receber conteúdo real e autorizado.
- Crescimento Digital mantido como capacidade complementar.
- FAQ, CTA final, tracking progressivo e WhatsApp contextual revisados.

## Atualização — 24/08/2026 — Projetos e prova social

### Concluído

- Seção pessoal do fundador removida da Home por decisão editorial.
- Links “Sobre” removidos do header e do footer para evitar destino inexistente.
- PrintGráfik promovida ao bloco principal de projetos, equilibrando sistemas, plataforma e desenvolvimento web.
- PrintGráfik removida do bloco web inferior para evitar duplicidade.
- Placeholder de depoimentos substituído pelos três textos reais fornecidos: MedicFlow, PrintGráfik e Sistema de Gestão para Gráfica Digital.

**Situação:** decisão editorial registrada; implementação e validação visual desta revisão concluídas em 24/08/2026.

### Validação

- HTML: um H1, 40 IDs únicos, 38 links e 33 assets locais válidos.
- Nenhuma rota interna vazia vinculada.
- Todos os módulos JavaScript passaram no `node --check`.
- Servidor local e assets utilizados responderam HTTP 200.
- Testes visuais concluídos em desktop e 375 px, incluindo menu, submenu, cases e FAQ.
- Console do navegador sem erros ou avisos.
- Contraste do título da seção Projetos corrigido após inspeção visual.

### Pendências editoriais

- Autorização final de publicação dos nomes, logos e screenshots.
- Métricas comprovadas, caso sejam publicadas futuramente.
- Favicon e assets Open Graph finais.

## Atualização — 22/08/2026 — Reposicionamento estratégico V2

### Concluído

- Criados `PRD_InFlowIA_Site_v2.md` e `FSD_v2.md` sem sobrescrever a documentação histórica.
- Fonte de verdade e plano alinhados à V2.
- Home reposicionada para Desenvolvimento de Soluções Digitais.
- Hero substituído por mensagem de software, sistemas, apps e web e visual de produto integrado.
- Dores movidas para a primeira seção após o hero.
- Soluções centrais revisadas para Sistemas, Aplicativos & Plataformas, Web e Automações & Integrações.
- Incluídos “Da planilha ao sistema”, projetos tecnológicos prioritários, processo em seis etapas e Crescimento Digital complementar.
- Menu, rodapé e metadados revisados; `noindex, nofollow` preservado durante o desenvolvimento.

### Decisões e pendências

- Rotas antigas foram preservadas e páginas futuras usam âncoras funcionais nesta fase.
- Cases seguem genéricos até autorização.
- QA visual manual e implementação das páginas internas permanecem para as próximas etapas.

**Última atualização:** 23/08/2026 — revisão premium e comercial da Home
**Fase atual:** V2.1 — Home tecnológica com evidência real
**Próximo passo recomendado:** aprovar editorialmente os projetos e fornecer foto/depoimentos antes da publicação.

## Estado atual

A fundação visual e a Home P0 foram implementadas com HTML semântico, CSS mobile-first e JavaScript Vanilla. A tela técnica temporária foi substituída por uma Home completa conforme a seção 10 do FSD.

Header, Footer, botões, badges, cards, ícones SVG, menu mobile, FAQ e animações progressivas estão implementados. Conteúdo e navegação permanecem disponíveis sem JavaScript; as melhorias interativas falham de forma isolada.

A primeira dobra foi reequilibrada após revisão visual do usuário: o H1 recebeu escala e largura mais adequadas, as colunas foram aproximadas, os espaçamentos foram reduzidos e o painel ganhou uma variante compacta para desktops com pouca altura.

Os projetos permanecem sujeitos à autorização editorial final. A página continua com `noindex, nofollow` e não está pronta para publicação.

Formulário, Formspree, WhatsApp contextual, coleta de UTMs e páginas técnicas estão implementados. GTM, GA4 e os textos finais de privacidade permanecem pendentes.

## Progresso por fase

### Fase 1 — Preparação, documentação e estrutura inicial

- [x] Contexto, plano e arquivos vivos.
- [x] Estrutura de rotas e assets.
- [x] Tokens, CSS-base e stubs JavaScript.
- [x] Entrada técnica temporária.
- [x] Logos aprovados preservados.
- [x] Portabilidade e validações básicas.

**Situação:** concluída.

### Fase 2 — Fundação visual e Home P0

- [x] Tipografia, containers, grids e superfícies refinados.
- [x] Header, Footer, botões, badges, cards e ícones reutilizáveis.
- [x] Hero, dois caminhos, problemas, soluções, diferenciais, processo e público.
- [x] Cases e fundador apresentados somente como placeholders explícitos de desenvolvimento.
- [x] FAQ acessível e CTA final sem antecipar integrações da Fase 3.
- [x] Um H1, IDs únicos, ARIA relacionado e assets validados estaticamente.
- [x] Módulos JavaScript validados com o Node.js empacotado do workspace.
- [x] Home, CSS, JavaScript e SVGs validados por servidor HTTP local com resposta 200.
- [x] Primeira dobra revisada a partir da captura do usuário e CSS responsivo para desktop baixo aplicado.
- [ ] Homologação visual e interativa em 320 px, 375 px, 412 px, tablet e desktop.
- [ ] Validação manual completa por teclado, menu, FAQ e `prefers-reduced-motion`.

**Situação:** implementada; conclusão pendente de homologação manual em navegador porque o controlador do navegador interno não inicializou no workspace UNC.

### Fase 3 — Conversão, formulário, tracking e consentimento

- [ ] WhatsApp contextual e formulário.
- [ ] Tracking, UTM e consentimento.

**Situação:** pendente; não iniciada.

### Fase 4 — Páginas P0 de Crescimento Digital

- [ ] Crescimento Digital.
- [ ] Criação de Sites.
- [ ] Captação Digital.

**Situação:** pendente.

### Fase 5 — Páginas P0 de Sistemas & Automação

- [ ] Sistemas & Automação.
- [ ] Automações & Integrações.
- [ ] Sistemas Sob Medida.

**Situação:** pendente.

### Fase 6 — Institucional, cases, contato, privacidade e 404

- [ ] Cases, Sobre e Contato.
- [ ] Política de Privacidade e 404.

**Situação:** pendente.

### Fase 7 — SEO técnico, qualidade e publicação P0

- [ ] SEO, testes, GitHub Pages, domínio, HTTPS e auditoria.

**Situação:** pendente.

### Fase 8 — Expansão P1

- [ ] Páginas por intenção, cases individuais e nichos.

**Situação:** pendente.

## Arquivos principais alterados na Fase 2

- `index.html`;
- `assets/css/base.css`;
- `assets/css/layout.css`;
- `assets/css/components.css`;
- `assets/css/animations.css`;
- `assets/css/pages/home.css`;
- `assets/js/main.js`;
- `assets/js/navigation.js`;
- `assets/js/accordion.js`;
- `assets/js/animations.js`;
- `assets/icons/services/`.

## Testes executados na Fase 2

- Estrutura HTML: um H1, IDs únicos, `aria-controls` válidos e ausência da tela técnica — aprovado.
- Assets locais referenciados — aprovados.
- Sintaxe de todos os módulos JavaScript com Node.js empacotado — aprovada.
- Servidor HTTP local: Home, CSS, JavaScript e SVG — HTTP 200.
- Revisão de 22/08: Home e CSS ajustado da primeira dobra — HTTP 200.
- `git diff --check`: interrompido apenas pelos espaços finais já existentes no cabeçalho Markdown do FSD; nenhuma correção aplicada ao documento-fonte.
- Navegador interno: indisponível por falha de inicialização dos arquivos temporários do controlador no workspace UNC.

## Revisão visual da Home — 23/08/2026

- [x] Hero conceitual anterior restaurado, sem montagem de screenshots na primeira dobra.
- [x] Screenshots de sistemas e sites ajustados para preservar a proporção original.
- [x] Telas verticais configuradas com encaixe integral, sem corte forçado.
- [x] Primeira dobra validada no navegador em 1440 × 900 px e 375 × 812 px.
- [x] Hero anterior confirmado no DOM e composição responsiva aprovada visualmente.

**Situação:** revisão concluída; imagens reais permanecem nas seções de projetos, com proporções preservadas.

### Simplificação das imagens de projetos

- [x] Sobreposições removidas dos três projetos de sistemas e dos dois projetos web.
- [x] Cada projeto passou a exibir somente um screenshot principal em fluxo normal.
- [x] Altura e largura artificiais removidas dos contêineres de mídia.
- [x] Estrutura preparada para receber uma montagem única e pronta por projeto.

## Pendências externas para publicação

- E-mail comercial, GTM e GA4.
- LinkedIn e site pessoal, se oficiais.
- Materiais e autorizações de cases.
- Mockups, favicons e imagens Open Graph.
- Política de Privacidade e textos finais de consentimento.
- Estratégia que impeça exposição acidental de `docs/` pelo GitHub Pages.

## Atualização — 24/08/2026 — Correção visual do formulário da Fase 3

### Concluído

- Formulário reorganizado em card responsivo: uma coluna no mobile e duas no desktop.
- Labels posicionadas acima dos controles e textarea em largura total.
- Campo obrigatório “Ramo da empresa” adicionado com validação de 2 a 100 caracteres.
- Estrutura HTML corrigida para separar formulário e CTA final.
- Controles de consentimento movidos para dentro do `body` e painel oculto corrigido.

### Validação

- JavaScript validado com `node --check`.
- HTML analisado pelo parser do Python e `git diff --check` aprovado.
- Navegador: grid desktop validado em duas colunas; mobile validado em uma coluna com 286 px úteis a 375 px.
- Endpoint público do Formspree configurado em 25/08/2026.

## Atualização — 24/08/2026 — Soluções técnicas V2

### Concluído

- Criadas as rotas `/sistemas-sob-medida/`, `/aplicativos-plataformas/` e `/automacoes-integracoes/`.
- Implementadas seções de hero, problema, entregáveis autorizados, processo, prova em validação e CTA.
- Criado o estilo responsivo compartilhado em `assets/css/pages/services.css`.

### Validação

- Estrutura HTML das três rotas analisada pelo parser do Python.
- `git diff --check` aprovado.

## Atualização — 24/08/2026 — Menu global padronizado

- O header da Home foi reutilizado nas três páginas técnicas.
- Estrutura, submenu, CTA e controle mobile agora são idênticos; apenas a indicação da rota ativa varia.
- Removida a variante temporária de menu estático da página de Aplicativos.
- Validação: controles `data-menu-toggle` e `data-navigation` presentes nas três rotas; `git diff --check` aprovado.

## Atualização — 24/08/2026 — Rota própria de Desenvolvimento Web

- Criada a rota `/desenvolvimento-web/` com hero, problemas, entregáveis, processo, projetos, FAQ e CTA.
- Adicionados os exemplos web PrintGráfik e Entre um Lugar e Outro com assets existentes.
- Menus, card da Home e links relacionados agora apontam para a rota própria.
- Validação: rota, assets, menu mobile e links verificados; `git diff --check` aprovado.
## Atualização — 24/08/2026 — Contato flutuante e redes sociais

- Adicionado botão circular de WhatsApp no canto inferior direito, usando ícone SVG colorido.
- Redes sociais foram movidas para o rodapé com ícones SVG coloridos e alinhamento ao container.
- Botão refinado com borda branca reforçada, foco visível e animação leve de elevação, escala e rotação no hover.
- WhatsApp usa o número e a mensagem pública de `assets/js/config.js`.
- Instagram oficial foi habilitado; Facebook permanece condicionado à URL oficial.
- Validação visual realizada em servidor HTTP local, com posição fixa aprovada em desktop.
- `node --check assets/js/main.js` e `git diff --check` aprovados.

## Atualização — 24/08/2026 — Rodapé global padronizado

- O mesmo rodapé completo da Home foi aplicado às cinco páginas implementadas.
- Os links internos do rodapé agora usam destinos absolutos e funcionam a partir de qualquer rota.
- Os fechamentos HTML das páginas de Sistemas, Aplicativos e Automações foram reparados.
- Validação: cinco rodapés idênticos, um `footer` por página, documentos HTML fechados corretamente e `git diff --check` aprovado.

## Atualização — 25/08/2026 — Formspree ativado

- Endpoint público `https://formspree.io/f/xwlegkon` configurado em `assets/js/config.js`.
- O formulário da Home recebeu `action` e `method="post"` para manter o envio básico disponível sem JavaScript.
- O envio progressivo continua usando `fetch`, com validação e estados seguros de carregamento, sucesso e erro.
- A documentação de insumos e pendências foi atualizada sem registrar chaves ou credenciais privadas.

## Atualização — 25/08/2026 — Contatos oficiais atualizados

- WhatsApp global alterado para `+55 51 98101-9127`, incluindo botão flutuante, fallback do formulário e CTAs da Home.
- Facebook oficial habilitado no rodapé global ao lado do Instagram, com ícone colorido e rótulo acessível.
- Links externos continuam abrindo em nova aba com `noopener noreferrer`.
