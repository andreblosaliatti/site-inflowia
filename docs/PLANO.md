# Plano de construção — Site InFlowIA

> Atualização V2 — 22/08/2026: `PRD_InFlowIA_Site_v2.md` e `FSD_v2.md` passam a orientar o posicionamento. Desenvolvimento de Soluções Digitais é o core; Crescimento Digital é complementar.

## Sequência vigente V2

1. **Estratégia e Home tecnológica** — implementada; QA visual manual pendente.
2. **Soluções técnicas** — Sistemas, Aplicativos & Plataformas e Automações & Integrações.
3. **Projetos** — hub e páginas individuais somente com autorização suficiente.
4. **Desenvolvimento Web** — hub, Criação de Sites e Landing Pages.
5. **Crescimento Digital** — hub, Tráfego Pago, Captação Digital e SEO.
6. **Conversão** — Contato, Formspree, WhatsApp, tracking e consentimento.
7. **Publicação** — SEO final, compatibilidade de rotas, QA, domínio e GitHub Pages.

Não criar páginas públicas vazias para antecipar a arquitetura. Até a implementação das páginas internas, a Home usa âncoras funcionais.

**Base vigente:** `docs/PRD_InFlowIA_Site_v2.md`, `docs/FSD_v2.md`, `docs/DESIGN.md` e `docs/DECISOES_TECNICAS.md`  
**Histórico:** `docs/FSD.md` versão 1.2 continua disponível para regras não substituídas.  
**Estratégia:** implementação incremental; cada fase só termina ao cumprir seus critérios de pronto.

## Fase 1 — Preparação, documentação e estrutura inicial

### Objetivo

Preparar um repositório portátil e a fundação técnica mínima, sem implementar páginas finais ou comportamentos de negócio.

### Checklist

- [x] Criar `AGENTS.md`, este plano e os arquivos vivos.
- [x] Criar a árvore inicial de rotas P0/P1 sem páginas públicas vazias.
- [x] Organizar CSS, JavaScript, imagens e ícones conforme o FSD.
- [x] Preservar os logos aprovados em `assets/logo/`.
- [x] Criar tokens, reset, base, layout, componentes, animações e utilitários mínimos.
- [x] Criar os módulos JavaScript previstos como stubs válidos.
- [x] Criar `index.html` técnico, temporário e não indexável.
- [x] Criar `README.md` e `.gitignore` sem dependências ou segredos.
- [x] Validar portabilidade e integridade básica.

### Critérios de pronto

- Estrutura coerente com o FSD, sem framework, backend, banco ou dependências.
- Ponto de entrada executável por servidor HTTP local.
- Nenhuma rota funcional, integração ou tela final implementada.
- Arquivos vivos refletem o estado real e `AGENTS.md` contém somente caminhos relativos.

### Áreas prováveis alteradas

`AGENTS.md`, `README.md`, `.gitignore`, `index.html`, `assets/`, diretórios de rotas e `docs/`.

### Dependências

Nenhuma externa. Os insumos finais de `docs/INSUMOS.md` não bloqueiam esta preparação.

## Fase 2 — Fundação visual e Home P0

### Objetivo

Concluir componentes reutilizáveis e implementar a Home como referência visual.

### Checklist

- [ ] Refinar tipografia, containers, grids e superfícies.
- [ ] Implementar Header, Footer, Button, Badge, cards, ícones e acessibilidade-base.
- [ ] Implementar Hero, dois caminhos, problemas, soluções, diferenciais, processo e público.
- [ ] Adicionar cases e fundador somente com material autorizado ou placeholder de desenvolvimento explícito.
- [ ] Implementar FAQ e CTA final sem antecipar integrações.
- [ ] Validar desde 320 px, teclado, foco e reduced motion.

### Critérios de pronto

- Home segue a seção 10 do FSD, tem um H1, HTML semântico e conteúdo útil sem JS.
- Nenhum dado ilustrativo parece resultado real.
- Componentes globais estão prontos para reutilização.

### Áreas prováveis alteradas

`index.html`, `assets/css/`, `assets/js/navigation.js`, `assets/js/accordion.js`, `assets/js/animations.js`, `assets/icons/` e `assets/images/`.

### Dependências

Foto e cases são obrigatórios na publicação; placeholders explícitos podem existir somente em revisão.

## Fase 3 — Conversão, formulário, tracking e consentimento

### Objetivo

Implementar conversão e mensuração transversais do FSD.

### Checklist

- [ ] Configurar dados públicos e WhatsApp contextual.
- [ ] Implementar LeadForm, validações, estados e campos ocultos.
- [ ] Integrar Formspree sem segredos e sem falso sucesso.
- [ ] Implementar eventos e UTMs sem bloquear navegação.
- [ ] Implementar preferências e Consent Mode conforme o tracking ativo.
- [ ] Validar falhas isoladas e ausência de dados pessoais em logs.

### Critérios de pronto

- WhatsApp funciona em desktop/mobile; formulário bloqueia duplicidade e só registra sucesso confirmado.
- Analytics e marketing respeitam consentimento e são opcionais para o funcionamento.
- Eventos seguem o FSD sem duplicidade perceptível.

### Áreas prováveis alteradas

`assets/js/config.js`, `forms.js`, `tracking.js`, `consent.js`, `main.js`, `assets/css/components.css` e páginas com conversão.

### Dependências

E-mail comercial, endpoint Formspree, GTM/GA4 e textos finais de consentimento antes da publicação.

## Fase 4 — Páginas P0 de Crescimento Digital

### Objetivo

Implementar o caminho “Quero crescer”.

### Checklist

- [ ] Implementar `/crescimento-digital/`.
- [ ] Implementar `/criacao-de-sites/` com os dois planos e preços aprovados.
- [ ] Implementar `/captacao-digital/` sem preços internos.
- [ ] Reutilizar componentes, mensagens, tracking e formulário.
- [ ] Não criar links para P1 ainda não publicada.
- [ ] Validar conteúdo, acessibilidade e responsividade.

### Critérios de pronto

- As três rotas atendem às seções 11–13 do FSD.
- Site e Captação estão diferenciados; promessas e preços obedecem ao FSD.
- Nenhuma página P1 é promovida antes de existir.

### Áreas prováveis alteradas

`crescimento-digital/`, `criacao-de-sites/`, `captacao-digital/`, estilos e assets relacionados.

### Dependências

Fases 2 e 3; cases exigem autorização.

## Fase 5 — Páginas P0 de Sistemas & Automação

### Objetivo

Implementar o caminho “Quero operar melhor”.

### Checklist

- [ ] Implementar `/sistemas-automacao/`.
- [ ] Implementar `/automacoes/` como P0 obrigatória.
- [ ] Implementar `/sistemas-sob-medida/`.
- [ ] Explicar triagem, diagnóstico, implantação e suporte corretamente.
- [ ] Não divulgar preços internos ou prazos sem escopo.
- [ ] Reutilizar conversão, tracking e formulário.

### Critérios de pronto

- Rotas atendem às seções 14, 15 e 26.4.
- Comunicação começa pelo problema empresarial, sem catálogo técnico.
- Nenhum preço fixo ou prazo sem escopo é prometido.

### Áreas prováveis alteradas

`sistemas-automacao/`, `automacoes/`, `sistemas-sob-medida/`, estilos, ícones e imagens.

### Dependências

Fases 2 e 3; cases exigem autorização.

## Fase 6 — Institucional, cases, contato, privacidade e 404

### Objetivo

Completar as rotas P0 institucionais e a prova social autorizada.

### Checklist

- [ ] Implementar `/cases/` somente com materiais autorizados.
- [ ] Implementar `/sobre/` sem equipe fictícia.
- [ ] Implementar `/contato/`.
- [ ] Implementar `/politica-de-privacidade/` somente com texto jurídico aprovado.
- [ ] Implementar `404.html` sem redirecionamento automático.
- [ ] Revisar Header e Footer em todas as páginas.

### Critérios de pronto

- Rotas P0 completas, sem conteúdo provisório publicável.
- Autorizações de cases registradas e nenhum dado pessoal exposto.
- Política usa o texto final aprovado.

### Áreas prováveis alteradas

`cases/`, `sobre/`, `contato/`, `politica-de-privacidade/`, `404.html`, estilos e imagens.

### Dependências

Materiais/autorização de cases, foto do fundador e texto jurídico.

## Fase 7 — SEO técnico, qualidade e publicação P0

### Objetivo

Concluir indexação, qualidade e publicação no domínio oficial.

### Checklist

- [ ] Revisar titles, descriptions, H1, canonicals, OG e JSON-LD.
- [ ] Criar favicon, manifest, robots e sitemap somente com rotas publicadas.
- [ ] Produzir imagens OG finais.
- [ ] Impedir que `docs/` seja exposta pelo GitHub Pages antes do deploy.
- [ ] Configurar Pages, domínio, HTTPS e só então `CNAME`.
- [ ] Executar todos os testes manuais do FSD.
- [ ] Auditar Core Web Vitals e configurar Search Console.

### Critérios de pronto

- Os 24 itens da Definition of Done do FSD foram atendidos.
- Nenhum segredo, placeholder, link quebrado ou rota P1 vazia está exposto.
- Domínio oficial usa HTTPS e analytics respeita consentimento.

### Áreas prováveis alteradas

Todos os HTML P0, arquivos técnicos da raiz, assets OG/favicons, analytics e documentação.

### Dependências

Fases 2–6 e todos os insumos de produção.

## Fase 8 — Expansão P1

### Objetivo

Adicionar páginas de intenção, cases individuais e nichos previstos.

### Checklist

- [ ] Implementar `/landing-pages/` após decisão editorial de preço.
- [ ] Implementar `/trafego-pago/` após decisão editorial de preço.
- [ ] Implementar `/seo/` sem promessas garantidas.
- [ ] Implementar `/cases/{slug}/` somente com material suficiente e autorizado.
- [ ] Implementar `/clinicas-medicas/`, `/psicologos/` e `/graficas/` sem exclusividade fictícia.
- [ ] Atualizar links, sitemap, metadados e testes por rota.

### Critérios de pronto

- Cada rota atende às seções 21, 26 e 27.
- Nenhuma rota vazia entra no sitemap ou recebe link.
- Conteúdo, autorização, SEO, acessibilidade e responsividade foram validados.

### Áreas prováveis alteradas

Diretórios P1, estilos, imagens, `sitemap.xml` e links internos.

### Dependências

Começa após a P0 publicada e estável e exige aprovação/insumos específicos.
