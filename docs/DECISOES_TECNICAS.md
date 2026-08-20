# DECISOES_TECNICAS.md — Site InFlowIA

**Versão:** 1.0  
**Data:** 19/08/2026  
**Status:** Aprovado como base técnica para elaboração do FSD  
**Produto:** Site institucional e comercial da InFlowIA  
**Documento de origem:** `PRD_InFlowIA_Site.md`

---

# 1. Objetivo deste documento

Este documento registra as decisões técnicas da V1 do site da InFlowIA.

Ele existe para impedir que decisões de arquitetura sejam tomadas de forma improvisada durante a implementação e para servir de restrição técnica ao `FSD.md`.

O FSD deverá respeitar estas decisões. Qualquer alteração posterior relevante deverá ser registrada explicitamente em uma nova versão deste arquivo.

---

# 2. Princípios técnicos

A implementação deverá priorizar, nesta ordem:

1. simplicidade;
2. velocidade de carregamento;
3. SEO;
4. facilidade de manutenção;
5. responsividade;
6. acessibilidade;
7. estabilidade;
8. conversão;
9. qualidade visual;
10. escalabilidade compatível com um site institucional.

O projeto **não deverá adotar complexidade de aplicação web quando um site estático resolver o problema**.

A V1 não utilizará framework frontend, backend próprio, banco de dados, CMS ou processo de build obrigatório.

---

# 3. Stack

## DT-001 — HTML

**Decisão:** HTML5 semântico.

O conteúdo principal de cada página deverá existir diretamente no HTML entregue ao navegador.

### Motivo

- melhor previsibilidade para SEO;
- carregamento simples;
- menor dependência de JavaScript;
- maior acessibilidade;
- compatibilidade direta com GitHub Pages;
- facilidade de manutenção.

### Regras

Utilizar elementos semânticos quando aplicável:

- `header`;
- `nav`;
- `main`;
- `section`;
- `article`;
- `aside`;
- `footer`;
- `figure`;
- `picture`;
- `form`;
- `button`.

Não criar uma SPA.

---

## DT-002 — CSS

**Decisão:** CSS3 nativo.

Não utilizar Tailwind, Bootstrap ou frameworks CSS na V1.

### Motivo

O Design System da InFlowIA já possui linguagem visual própria e o uso de CSS nativo evita:

- dependência desnecessária;
- aumento de bundle;
- classes utilitárias excessivas no HTML;
- dificuldade de manter identidade visual própria.

### Recursos autorizados

- CSS Custom Properties;
- CSS Grid;
- Flexbox;
- `clamp()`;
- container queries quando realmente úteis;
- media queries;
- pseudo-elementos;
- gradients;
- filters;
- masks;
- transitions;
- keyframes;
- `@supports`;
- `prefers-reduced-motion`.

---

## DT-003 — JavaScript

**Decisão:** JavaScript Vanilla moderno, organizado em ES Modules.

Não utilizar React, Vue, Angular, jQuery ou frameworks equivalentes.

### JavaScript será usado somente quando necessário para:

- menu mobile;
- accordions;
- modais, se existirem;
- formulários;
- feedback de envio;
- tracking de eventos;
- animações condicionais;
- `IntersectionObserver`;
- filtros de cases, se implementados;
- pequenas interações;
- controle de consentimento;
- mensagem contextual do WhatsApp.

### Regra

Conteúdo essencial e navegação não podem depender de JavaScript para existir.

---

# 4. Arquitetura de renderização

## DT-004 — Site multipágina estático

**Decisão:** arquitetura MPA estática.

Cada rota pública relevante terá um arquivo HTML real.

Não utilizar client-side routing.

### Estrutura de URL

Para evitar URLs públicas terminadas em `.html`, páginas internas serão organizadas como diretórios com `index.html`.

Exemplo:

```text
/
├── index.html
├── crescimento-digital/
│   └── index.html
├── sistemas-automacao/
│   └── index.html
├── criacao-de-sites/
│   └── index.html
└── cases/
    └── index.html
```

Assim, a URL pública poderá ser:

```text
https://dominio.com/criacao-de-sites/
```

em vez de:

```text
https://dominio.com/criacao-de-sites.html
```

### Motivo

- funciona sem regras de rewrite do servidor;
- é compatível com hospedagem estática;
- produz URLs limpas;
- facilita indexação e compartilhamento.

---

# 5. Hospedagem e publicação

## DT-005 — GitHub Pages

**Decisão:** o site será hospedado no GitHub Pages.

O GitHub Pages será usado exclusivamente para servir os arquivos estáticos do site.

### Conteúdo publicado

- HTML;
- CSS;
- JavaScript;
- SVG;
- imagens;
- fontes somente se futuramente aprovadas;
- arquivos SEO;
- manifest/favicons.

Nenhuma lógica de backend será executada no GitHub Pages.

---

## DT-006 — Repositório

**Decisão:** repositório Git dedicado ao site da InFlowIA.

Branch principal:

```text
main
```

### Regra de trabalho

- desenvolvimento em branches quando a alteração for relevante;
- `main` representa a versão publicável;
- commits devem ser pequenos e descritivos;
- não armazenar segredos no repositório.

---

## DT-007 — Deploy

**Decisão:** GitHub Pages configurado inicialmente com **Deploy from a branch**, publicando a branch `main`.

Não será criado pipeline de build apenas para parecer mais sofisticado.

### Motivo

O site não possui etapa de compilação.

Fluxo:

```text
alteração local
↓
teste
↓
commit
↓
push para main
↓
GitHub Pages publica
```

### Evolução futura

GitHub Actions poderá ser introduzido caso sejam necessários:

- validação automática;
- minificação;
- testes;
- geração automática de sitemap;
- otimização automática de imagens;
- deploy com etapas adicionais.

Não é requisito da V1.

---

# 6. Domínio e HTTPS

## DT-008 — Domínio próprio

**Decisão:** utilizar domínio próprio da InFlowIA quando o domínio definitivo for informado.

O domínio não deverá permanecer publicamente dependente do endereço `*.github.io`.

### Arquivo

O projeto deverá suportar arquivo:

```text
CNAME
```

na raiz quando necessário pela configuração do GitHub Pages.

---

## DT-009 — HTTPS

**Decisão:** HTTPS obrigatório.

Após a configuração correta do domínio, habilitar `Enforce HTTPS` no GitHub Pages.

Não será publicada versão HTTP como destino principal.

---

# 7. Estrutura de arquivos

## DT-010 — Organização do projeto

Estrutura-base:

```text
/
├── index.html
├── 404.html
├── CNAME
├── robots.txt
├── sitemap.xml
├── site.webmanifest
│
├── crescimento-digital/
│   └── index.html
├── sistemas-automacao/
│   └── index.html
├── criacao-de-sites/
│   └── index.html
├── captacao-digital/
│   └── index.html
├── landing-pages/
│   └── index.html
├── trafego-pago/
│   └── index.html
├── seo/
│   └── index.html
├── automacoes/
│   └── index.html
├── sistemas-sob-medida/
│   └── index.html
├── cases/
│   ├── index.html
│   └── [case-slug]/
│       └── index.html
├── sobre/
│   └── index.html
├── contato/
│   └── index.html
├── politica-de-privacidade/
│   └── index.html
│
├── assets/
│   ├── css/
│   │   ├── tokens.css
│   │   ├── reset.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── animations.css
│   │   ├── utilities.css
│   │   └── pages/
│   │       ├── home.css
│   │       ├── services.css
│   │       ├── cases.css
│   │       └── contact.css
│   │
│   ├── js/
│   │   ├── config.js
│   │   ├── main.js
│   │   ├── navigation.js
│   │   ├── accordion.js
│   │   ├── animations.js
│   │   ├── forms.js
│   │   ├── tracking.js
│   │   └── consent.js
│   │
│   ├── images/
│   │   ├── brand/
│   │   ├── hero/
│   │   ├── cases/
│   │   ├── services/
│   │   ├── founder/
│   │   └── og/
│   │
│   └── icons/
│       ├── ui/
│       └── services/
│
└── README.md
```

### Observação

Landing pages por nicho poderão ser adicionadas posteriormente como:

```text
/clinicas-medicas/
/psicologos/
/graficas/
```

sem alteração estrutural do projeto.

---

# 8. Design System

## DT-011 — Fonte de verdade visual

**Decisão:** utilizar o Design System InFlowIA já criado como referência visual da implementação.

O arquivo de referência atual é:

```text
inflowia-design-system-premium.html
```

O Design System deverá ser transformado em tokens e componentes reutilizáveis, não copiado indiscriminadamente página por página.

---

## DT-012 — Design tokens

Variáveis globais deverão existir em `tokens.css`.

Exemplo conceitual:

```css
:root {
  --color-bg: ...;
  --color-surface: ...;
  --color-primary: ...;
  --color-secondary: ...;
  --color-text: ...;
  --color-muted: ...;
  --color-border: ...;

  --space-xs: ...;
  --space-sm: ...;
  --space-md: ...;
  --space-lg: ...;
  --space-xl: ...;

  --radius-sm: ...;
  --radius-md: ...;
  --radius-lg: ...;

  --shadow-sm: ...;
  --shadow-md: ...;
  --shadow-glow: ...;
}
```

Valores finais serão especificados no FSD/UI implementation.

---

## DT-013 — Ícones

**Decisão:** ícones principais serão SVG próprios ou SVGs explicitamente selecionados e tratados conforme o Design System.

Não utilizar emoji como ícone de interface final.

Não depender de biblioteca de ícones inteira apenas para utilizar poucos símbolos.

### Estilo

- gradiente azul/ciano;
- glow controlado;
- linhas consistentes;
- profundidade moderada;
- mesma linguagem visual;
- boa leitura em tamanhos pequenos.

---

## DT-014 — Dashboards e elementos de interface

Dashboards decorativos serão construídos preferencialmente com:

- HTML;
- CSS;
- SVG.

Não utilizar biblioteca de gráficos na V1 apenas para elementos ilustrativos.

### Regra de evidência

Dashboard demonstrativo não poderá ser visualmente apresentado como métrica real de cliente.

Dados reais somente quando houver fonte e autorização.

---

# 9. Tipografia

## DT-015 — Fontes

**Decisão V1:** não criar dependência obrigatória de serviço externo de fontes.

Utilizar stack segura de fontes sem serifa:

```css
font-family:
  Inter,
  ui-sans-serif,
  system-ui,
  -apple-system,
  "Segoe UI",
  Roboto,
  Arial,
  sans-serif;
```

Caso uma fonte oficial da marca seja definida futuramente, a decisão deverá ser revisada.

### Motivo

- performance;
- estabilidade;
- menor dependência externa;
- menor complexidade de privacidade;
- bom fallback entre plataformas.

---

# 10. Imagens

## DT-016 — Formatos

Ordem preferencial:

1. SVG para logos, ícones e gráficos vetoriais;
2. AVIF quando houver ganho relevante e compatibilidade adequada;
3. WebP para fotografias/mockups;
4. PNG somente quando transparência ou fidelidade específica exigir;
5. JPEG somente para legado ou casos específicos.

---

## DT-017 — Responsividade de imagens

Utilizar quando aplicável:

- `<picture>`;
- `srcset`;
- `sizes`;
- `width`;
- `height`;
- `loading="lazy"`;
- `decoding="async"`.

Imagem principal acima da dobra não deverá receber lazy load quando isso prejudicar o LCP.

---

## DT-018 — Assets reais

Prioridade visual:

```text
interfaces reais
>
screenshots reais
>
mockups dos projetos
>
ilustrações próprias
>
imagens genéricas
```

Evitar banco de imagens corporativo genérico.

---

# 11. Animações

## DT-019 — Estratégia

Animações deverão ser implementadas principalmente com CSS e APIs nativas do navegador.

JavaScript poderá ativar classes quando elementos entrarem no viewport via `IntersectionObserver`.

### Não usar na V1

- GSAP;
- Three.js;
- bibliotecas grandes de partículas;
- engines de animação pesadas;

a menos que uma necessidade visual específica seja aprovada posteriormente.

---

## DT-020 — Regras de movimento

Priorizar animações de:

- `transform`;
- `opacity`.

Evitar animações frequentes de propriedades que causam layout/repaint pesado.

Implementar:

```css
@media (prefers-reduced-motion: reduce) {
  /* reduzir ou remover animações não essenciais */
}
```

Animações nunca poderão bloquear CTA, navegação ou leitura.

---

# 12. Componentes de interface

## DT-021 — Componentes reutilizáveis

Os seguintes componentes deverão possuir implementação visual reutilizável:

- header;
- navegação;
- menu mobile;
- button;
- badge;
- service card;
- case card;
- KPI card;
- bento card;
- dashboard panel;
- workflow node;
- pricing card;
- browser mockup;
- smartphone mockup;
- section header;
- FAQ accordion;
- form field;
- CTA banner;
- footer;
- cookie/consent banner.

A reutilização ocorrerá principalmente por:

- classes CSS;
- padrões de markup;
- funções JavaScript quando necessárias.

---

## DT-022 — Header e footer

Não será criado sistema de templating/backend somente para evitar duplicação de header/footer.

Como a V1 é estática, o markup estrutural poderá ser repetido nas páginas.

### Motivo

- mantém HTML completo mesmo sem JS;
- reduz dependência;
- favorece SEO e acessibilidade;
- evita injeção tardia de conteúdo estrutural.

### Mitigação da duplicação

- manter markup padronizado;
- centralizar URLs, WhatsApp e identificadores variáveis em `config.js` quando aplicável;
- revisar todas as páginas ao alterar navegação global.

Se o número de páginas crescer significativamente, poderá ser introduzida uma etapa de geração estática no futuro.

---

# 13. Formulários

## DT-023 — Backend do formulário

**Decisão:** utilizar Formspree como backend externo de formulário na V1.

O GitHub Pages não possuirá backend próprio.

### Fluxo

```text
usuário
↓
form HTML
↓
validação client-side
↓
Formspree
↓
notificação/armazenamento conforme configuração do serviço
↓
feedback de sucesso/erro no site
```

### Motivo

- compatível com site HTML estático;
- evita backend próprio;
- permite manter formulário real além do WhatsApp;
- possui tratamento próprio de submissões e mecanismos de proteção contra spam.

---

## DT-024 — Implementação do formulário

O formulário deverá utilizar HTML semântico e JavaScript apenas para melhorar a experiência.

Requisitos:

- `label` associado;
- validação HTML nativa;
- validação complementar em JS;
- estado `idle`;
- estado `sending`;
- estado `success`;
- estado `error`;
- proteção contra múltiplos envios;
- mensagem clara ao usuário;
- campo de origem/página;
- parâmetros UTM quando disponíveis.

### Regra

Não colocar senha, token secreto ou credencial no frontend.

---

## DT-025 — Spam

Proteção em camadas:

1. recursos do provedor;
2. honeypot quando compatível;
3. limites e validações;
4. CAPTCHA somente se spam real justificar.

Não adicionar CAPTCHA pesado preventivamente.

---

# 14. WhatsApp

## DT-026 — CTA primário

WhatsApp continuará sendo o CTA principal.

Número e mensagem-base ficarão centralizados em configuração.

Exemplo:

```js
export const CONTACT = {
  whatsappNumber: "...",
  defaultMessage: "..."
};
```

---

## DT-027 — Mensagem contextual

O CTA poderá construir mensagem diferente conforme a página.

Exemplos:

```text
Home:
Olá, vim pelo site da InFlowIA e gostaria de entender qual solução faz sentido para minha empresa.

Sistemas:
Olá, vim pela página de Sistemas Sob Medida e gostaria de conversar sobre um sistema.

Sites:
Olá, vim pela página de criação de sites e gostaria de solicitar uma avaliação.
```

Os textos finais pertencem ao FSD/conteúdo.

---

# 15. Analytics e tracking

## DT-028 — Google Tag Manager

**Decisão:** instalar Google Tag Manager como camada central de gerenciamento de tags.

### Motivo

Permite gerenciar posteriormente:

- Google Analytics 4;
- Google Ads;
- Meta Pixel;
- eventos adicionais;

sem exigir alteração do código-fonte para cada ajuste simples de tag.

---

## DT-029 — Google Analytics 4

GA4 será a ferramenta principal de analytics.

Eventos mínimos do PRD:

```text
whatsapp_click
form_start
form_submit
service_view
case_view
cta_click
```

### Parâmetros recomendados

Quando relevantes:

```text
page_type
service
case_name
cta_location
cta_label
lead_source
utm_source
utm_medium
utm_campaign
```

O esquema final será fechado no FSD.

---

## DT-030 — Eventos

Eventos não deverão ser disparados duplicadamente.

A camada `tracking.js` deverá centralizar eventos próprios da interface sempre que isso evitar lógica espalhada.

Exemplo conceitual:

```js
trackEvent("whatsapp_click", {
  page_type: "service",
  service: "site_empresarial",
  cta_location: "hero"
});
```

A implementação deve continuar funcional mesmo que analytics esteja indisponível.

---

# 16. Consentimento e privacidade

## DT-031 — Arquitetura de consentimento

A implementação deverá estar preparada para categorias:

- necessárias;
- analytics;
- marketing.

Cookies estritamente necessários não dependem de opção do usuário.

Tags de analytics/marketing deverão respeitar a decisão de consentimento definida para o site.

---

## DT-032 — Consent Mode

Quando Google Analytics/Google Ads estiverem ativos, integrar Google Consent Mode com o mecanismo de consentimento.

A implementação inicial deverá preferir comportamento conservador:

- consentimento não presumido;
- preferências persistidas localmente;
- possibilidade de alterar escolha;
- tags de marketing não liberadas antes da autorização correspondente.

### Observação jurídica

A implementação técnica não substitui avaliação jurídica sobre base legal, texto do banner, Política de Privacidade ou necessidade de consentimento em cada cenário.

---

## DT-033 — Armazenamento local

`localStorage` poderá ser utilizado apenas para dados não sensíveis, por exemplo:

- preferência de consentimento;
- estado de elementos de interface quando justificável.

Não armazenar dados de leads, mensagens ou informações pessoais no navegador além do necessário para a interação corrente.

---

# 17. SEO técnico

## DT-034 — HTML indexável

Cada página indexável deverá possuir conteúdo real no HTML.

Não depender de JavaScript para renderizar:

- título;
- H1;
- conteúdo principal;
- links internos;
- CTA principal.

---

## DT-035 — Metadados

Cada página indexável terá:

- `<title>` único;
- meta description única;
- canonical;
- Open Graph;
- social preview;
- `lang="pt-BR"`;
- viewport;
- favicon;
- theme-color quando aplicável.

---

## DT-036 — Open Graph

Criar imagem OG específica para páginas prioritárias.

Dimensão recomendada do projeto:

```text
1200 × 630
```

No mínimo:

- Home;
- Sites;
- Captação Digital;
- Sistemas;
- Automações;
- Cases.

---

## DT-037 — Structured Data

Utilizar JSON-LD somente quando o conteúdo justificar.

Tipos previstos:

- `Organization`;
- `WebSite`;
- `Service`;
- `BreadcrumbList`;
- outros tipos adequados a cases/conteúdo quando aplicável.

Não adicionar schema que descreva conteúdo inexistente.

---

## DT-038 — Sitemap

Manter `sitemap.xml` na raiz.

Como a V1 não possui processo de build, o sitemap será inicialmente atualizado manualmente quando páginas indexáveis forem criadas ou removidas.

Se o volume crescer, automatizar posteriormente.

---

## DT-039 — Robots

Manter:

```text
/robots.txt
```

na raiz.

O arquivo deverá:

- permitir rastreamento das páginas públicas;
- apontar para o sitemap;
- não ser usado como mecanismo de segurança.

---

## DT-040 — Canonical

Todas as páginas indexáveis deverão possuir canonical absoluto apontando para o domínio oficial final.

---

# 18. URL e navegação

## DT-041 — Slugs

Regras:

- português;
- minúsculos;
- sem acentos;
- hífens;
- curtos;
- descritivos;
- evitar datas e parâmetros permanentes.

Exemplos:

```text
/criacao-de-sites/
/captacao-digital/
/sistemas-sob-medida/
/automacoes/
/cases/sistema-gestao-graficas/
```

---

## DT-042 — Links internos

Utilizar links HTML normais.

Não interceptar navegação para simular SPA.

Links internos importantes deverão ser rastreáveis por crawlers sem executar JavaScript.

---

# 19. Página 404

## DT-043 — 404.html

Criar `404.html` compatível com GitHub Pages.

Conteúdo mínimo:

- mensagem clara;
- link para Home;
- links para soluções principais;
- CTA WhatsApp;
- identidade visual consistente.

Não redirecionar automaticamente toda URL inválida para a Home.

---

# 20. Performance

## DT-044 — Sem dependências pesadas

A V1 não deverá utilizar biblioteca externa quando um recurso nativo resolver o mesmo problema de forma razoável.

---

## DT-045 — JavaScript

Scripts próprios deverão usar:

```html
<script type="module">
```

ou arquivos equivalentes com `type="module"`.

Evitar JavaScript bloqueante no `<head>`.

---

## DT-046 — CSS crítico

Não será criado sistema complexo de critical CSS na primeira implementação.

Primeiro garantir:

- folhas pequenas;
- organização adequada;
- ausência de framework pesado;
- carregamento simples.

Otimizações adicionais serão guiadas por medição real.

---

## DT-047 — Core Web Vitals

Metas do PRD:

- LCP preferencialmente ≤ 2,5 s;
- CLS ≤ 0,1;
- INP ≤ 200 ms quando possível.

Avaliar em ambiente publicado e dispositivo móvel.

Não sacrificar clareza de conteúdo para perseguir nota Lighthouse artificialmente.

---

# 21. Responsividade

## DT-048 — Estratégia mobile-first

CSS deverá partir de experiência mobile e expandir progressivamente.

Breakpoints exatos serão especificados durante implementação, evitando quantidade excessiva.

### Testes mínimos

- 320 px;
- 360/375 px;
- 390/412 px;
- tablet;
- notebook;
- desktop amplo.

---

# 22. Acessibilidade

## DT-049 — Meta

Buscar conformidade WCAG 2.2 AA nos componentes e páginas principais.

### Obrigatório

- contraste;
- foco visível;
- `alt`;
- labels;
- ordem lógica;
- navegação por teclado;
- `aria-expanded` em accordions;
- `aria-current` na navegação quando aplicável;
- `aria-live` no feedback de formulário quando necessário;
- skip link para conteúdo;
- não depender somente de cor;
- respeito a `prefers-reduced-motion`.

---

# 23. Segurança

## DT-050 — Arquitetura sem segredos

Nenhuma chave privada, senha, token secreto ou credencial poderá estar presente em:

- HTML;
- CSS;
- JS;
- repositório;
- arquivos públicos do GitHub Pages.

Qualquer serviço que exija segredo server-side não poderá ser integrado diretamente ao frontend.

---

## DT-051 — Conteúdo do usuário

O site não receberá uploads na V1.

Formulários deverão solicitar apenas dados necessários ao contato comercial.

---

## DT-052 — Dependências de terceiros

Reduzir quantidade de scripts externos.

Cada dependência deverá ter função comercial ou técnica clara.

Dependências inicialmente previstas:

- Google Tag Manager;
- Formspree.

Google Ads e Meta Pixel somente quando realmente utilizados.

---

# 24. CMS e conteúdo

## DT-053 — Sem CMS na V1

Não haverá WordPress, headless CMS ou painel administrativo.

Conteúdo será versionado no próprio repositório.

### Motivo

- site relativamente pequeno;
- fundador possui capacidade técnica;
- maior performance;
- menor superfície de ataque;
- menor custo;
- menor manutenção;
- GitHub Pages não executa backend próprio.

---

## DT-054 — Cases

Cada case será uma página estática.

Estrutura visual padronizada, mas conteúdo escrito diretamente no HTML.

Somente cases autorizados serão publicados.

---

## DT-055 — Blog

Blog não será implementado na V1.

Se a estratégia de SEO justificar blog futuramente, a decisão técnica poderá ser revista antes de adicionar dezenas de artigos manualmente.

---

# 25. Configurações centralizadas

## DT-056 — `config.js`

Dados que mudam com frequência e não afetam SEO principal poderão ser centralizados.

Exemplos:

- WhatsApp;
- e-mail;
- links sociais;
- identificadores de tracking auxiliares;
- mensagens contextuais;
- ano, quando aplicável.

### Regra

Dados essenciais para SEO ou conteúdo visível principal não devem existir apenas em JavaScript.

---

# 26. Git e versionamento

## DT-057 — `.gitignore`

O repositório deverá ignorar:

- arquivos temporários;
- configurações locais de IDE quando desnecessárias;
- arquivos de sistema;
- artefatos locais;
- dados privados.

---

## DT-058 — README

O projeto deverá possuir `README.md` com:

- objetivo;
- estrutura;
- como rodar localmente;
- como publicar;
- domínio;
- padrão de branches;
- estrutura de assets;
- instruções para adicionar página/case.

---

# 27. Ambiente local

## DT-059 — Servidor local

Não abrir o projeto apenas por `file://` durante desenvolvimento.

Utilizar servidor HTTP local simples, por exemplo:

```text
VS Code Live Server
```

ou equivalente.

### Motivo

ES Modules e caminhos de recursos devem ser testados em condições semelhantes às de hospedagem HTTP.

---

# 28. Qualidade e testes

## DT-060 — Testes funcionais manuais

Antes de cada publicação relevante:

- navegação;
- menu mobile;
- CTAs;
- WhatsApp;
- formulário;
- 404;
- links externos;
- accordions;
- consentimento;
- eventos;
- imagens;
- responsividade.

---

## DT-061 — Browsers

Testar pelo menos:

- Chrome;
- Edge;
- Firefox;
- Safari/iOS quando disponível.

Priorizar versões modernas.

Não garantir compatibilidade com navegadores obsoletos.

---

## DT-062 — Validação de HTML e acessibilidade

Antes do lançamento:

- verificar erros estruturais de HTML;
- revisar heading hierarchy;
- testar navegação por teclado;
- verificar labels;
- verificar `alt`;
- revisar contraste.

---

# 29. Ambiente de produção

## DT-063 — Produção única na V1

Não haverá infraestrutura separada de backend.

A prévia poderá ser:

- branch secundária;
- execução local;
- URL de GitHub Pages de teste quando necessário.

Não criar sistema de staging complexo na V1.

---

# 30. Observabilidade

## DT-064 — Erros frontend

Não será integrado serviço pago de monitoramento de erro na V1.

Erros deverão ser identificados por:

- testes;
- console;
- feedback de formulário;
- Analytics quando aplicável.

Sentry ou equivalente poderá ser avaliado futuramente se a complexidade JavaScript aumentar.

---

# 31. Estratégia de evolução

As decisões acima são adequadas ao site institucional atual.

Reavaliar arquitetura se futuramente surgir necessidade real de:

- CMS editorial frequente;
- centenas de artigos;
- área logada;
- autenticação;
- dashboards reais;
- banco de dados;
- pagamentos;
- formulários com lógica complexa;
- conteúdo dinâmico;
- portal de clientes;
- internacionalização ampla.

Nesses cenários, GitHub Pages + HTML estático poderá deixar de ser a arquitetura adequada.

Não antecipar essa complexidade antes da necessidade.

---

# 32. Decisões explicitamente rejeitadas para a V1

| Alternativa | Decisão |
|---|---|
| React | Não utilizar |
| Vue | Não utilizar |
| Angular | Não utilizar |
| Next.js | Não utilizar |
| WordPress | Não utilizar |
| CMS headless | Não utilizar |
| Backend próprio | Não utilizar |
| Banco de dados | Não utilizar |
| Node obrigatório em produção | Não utilizar |
| Tailwind | Não utilizar |
| Bootstrap | Não utilizar |
| jQuery | Não utilizar |
| GSAP | Não utilizar inicialmente |
| Three.js | Não utilizar inicialmente |
| Chart.js apenas para decoração | Não utilizar |
| SPA | Não utilizar |
| Router JavaScript | Não utilizar |
| Deploy complexo | Não utilizar |
| Blog na V1 | Não implementar |

---

# 33. Dependências externas aprovadas

## V1

1. **GitHub Pages** — hospedagem estática.
2. **Formspree** — backend de formulário.
3. **Google Tag Manager** — gerenciamento de tags.
4. **Google Analytics 4** — analytics.

## Condicionais

5. Google Ads tag — quando houver campanha.
6. Meta Pixel — quando houver campanha Meta.
7. Ferramenta/CMP adicional de consentimento — somente se a solução própria não atender os requisitos finais.

---

# 34. Pendências de configuração

As decisões abaixo não exigem mudança de arquitetura, mas precisam ser preenchidas antes do lançamento:

- [ ] domínio oficial;
- [ ] repositório GitHub oficial;
- [ ] número de WhatsApp;
- [ ] e-mail comercial;
- [ ] ID do Formspree;
- [ ] GTM Container ID;
- [ ] GA4 Measurement ID/configuração;
- [ ] links sociais;
- [ ] favicon final;
- [ ] OG principal;
- [ ] Política de Privacidade;
- [ ] textos finais do consentimento;
- [ ] cases autorizados;
- [ ] logos autorizados;
- [ ] screenshots autorizados.

---

# 35. Regras para o FSD

O `FSD.md` deverá:

1. respeitar arquitetura multipágina estática;
2. não introduzir backend próprio;
3. não introduzir frameworks;
4. não introduzir CMS;
5. detalhar cada rota real;
6. detalhar estrutura de cada página;
7. definir componentes;
8. definir estados e comportamento dos componentes;
9. definir mensagens contextuais do WhatsApp;
10. definir campos e estados dos formulários;
11. definir esquema de tracking;
12. definir consentimento;
13. detalhar responsividade;
14. detalhar acessibilidade;
15. definir metadados SEO por tipo de página;
16. definir estrutura dos cases;
17. definir comportamento da página 404;
18. estabelecer critérios de aceitação verificáveis.

O FSD não poderá inventar funcionalidades além do PRD e destas decisões técnicas.

---

# 36. Resumo da arquitetura

```text
Usuário
   │
   ▼
GitHub Pages
   │
   ├── HTML semântico
   ├── CSS nativo
   ├── JavaScript Vanilla / ES Modules
   ├── SVG + imagens otimizadas
   │
   ├────────────► WhatsApp
   │
   ├────────────► Formspree
   │
   └────────────► Google Tag Manager
                      │
                      ├── GA4
                      ├── Google Ads (futuro)
                      └── Meta Pixel (quando aplicável)
```

Não existe servidor de aplicação da InFlowIA na V1.

---

# 37. Decisão final

A V1 do site da InFlowIA será um **site multipágina estático, desenvolvido em HTML5, CSS3 e JavaScript Vanilla, hospedado no GitHub Pages, sem framework, sem CMS, sem backend próprio e sem processo de build obrigatório**.

A arquitetura prioriza:

- baixo custo;
- velocidade;
- SEO;
- controle visual;
- simplicidade;
- facilidade de publicação;
- baixa manutenção;
- capacidade de criar landing pages rapidamente.

Essa decisão é compatível com o estágio atual da InFlowIA e com o papel do site como plataforma institucional, comercial e de aquisição.
