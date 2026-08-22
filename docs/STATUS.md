# Status do projeto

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

**Última atualização:** 22/08/2026 — reposicionamento estratégico e Home V2  
**Fase atual:** V2.1 — Estratégia e Home tecnológica  
**Próximo passo recomendado:** homologar visualmente a Home e então implementar as páginas de soluções técnicas.

## Estado atual

A fundação visual e a Home P0 foram implementadas com HTML semântico, CSS mobile-first e JavaScript Vanilla. A tela técnica temporária foi substituída por uma Home completa conforme a seção 10 do FSD.

Header, Footer, botões, badges, cards, ícones SVG, menu mobile, FAQ e animações progressivas estão implementados. Conteúdo e navegação permanecem disponíveis sem JavaScript; as melhorias interativas falham de forma isolada.

A primeira dobra foi reequilibrada após revisão visual do usuário: o H1 recebeu escala e largura mais adequadas, as colunas foram aproximadas, os espaçamentos foram reduzidos e o painel ganhou uma variante compacta para desktops com pouca altura.

Cases e foto do fundador permanecem como placeholders de desenvolvimento explicitamente identificados. A página continua com `noindex, nofollow` e não está pronta para publicação.

Não foram implementados formulário, Formspree, WhatsApp contextual dinâmico, tracking, UTMs, consentimento ou páginas de serviço. O CTA final usa o número público já aprovado na configuração.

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

## Pendências externas para publicação

- E-mail comercial, endpoint Formspree, GTM e GA4.
- LinkedIn e site pessoal, se oficiais.
- Foto do fundador, materiais e autorizações de cases.
- Mockups, favicons e imagens Open Graph.
- Política de Privacidade e textos finais de consentimento.
- Estratégia que impeça exposição acidental de `docs/` pelo GitHub Pages.
