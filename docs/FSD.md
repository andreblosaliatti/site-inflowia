# FSD — Site Institucional e Comercial da InFlowIA

**Versão:** 1.2  
**Data:** 21/08/2026  
**Status:** Validado para codificação; publicação condicionada aos insumos finais  
**Produto:** Site institucional e comercial da InFlowIA  
**Arquitetura:** site multipágina estático em HTML5, CSS3 e JavaScript Vanilla  
**Hospedagem:** GitHub Pages  

---

# 1. Objetivo do FSD

Este documento transforma os requisitos de produto e as decisões técnicas da InFlowIA em uma especificação implementável.

O FSD define:

- escopo funcional da V1;
- arquitetura de páginas e URLs;
- componentes reutilizáveis;
- estrutura de conteúdo de cada página;
- comportamento de navegação;
- formulários e estados;
- integração com WhatsApp;
- analytics e eventos;
- consentimento;
- SEO técnico;
- responsividade;
- acessibilidade;
- performance;
- segurança;
- organização de arquivos;
- critérios de aceitação;
- procedimento de publicação.

O FSD não cria funcionalidades de negócio além das já aprovadas.

## 1.1 Documentos visuais e precedência

A referência visual oficial está consolidada em `docs/DESIGN.md`, extraída do protótipo aprovado `docs/inflowia-design-system-premium.html`.

Em caso de divergência, prevalecem, nesta ordem:

1. este FSD para escopo, comportamento, regras de negócio, conteúdo obrigatório e restrições técnicas;
2. `docs/DESIGN.md` para decisões visuais;
3. o protótipo HTML como referência de aparência e composição, sem reaproveitamento obrigatório de seu código.

---

# 2. Princípios de implementação

A implementação deve obedecer aos seguintes princípios, nesta ordem:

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

A V1 não deve introduzir complexidade de aplicação web onde HTML estático resolva o problema.

---

# 3. Escopo da V1

## 3.1 Objetivos funcionais

O site deve:

- apresentar a InFlowIA como empresa;
- comunicar a proposta central “Tecnologia para sua empresa crescer e operar melhor.”;
- separar claramente os dois caminhos comerciais: Crescimento Digital e Sistemas & Automação;
- apresentar quatro soluções centrais;
- mostrar cases reais autorizados;
- apresentar o fundador;
- gerar conversas via WhatsApp;
- gerar leads via formulário;
- apoiar SEO, outbound, indicações e mídia paga;
- permitir expansão futura com páginas por serviço, case e nicho sem alteração estrutural da arquitetura.

## 3.2 Soluções centrais

1. Site Empresarial;
2. Captação Digital;
3. Automações & Integrações;
4. Sistemas Sob Medida.

## 3.3 Fora do escopo da V1

Não implementar:

- e-commerce;
- checkout ou pagamento online;
- área logada;
- CRM próprio;
- chatbot de IA obrigatório;
- orçamento automático de software;
- backend próprio;
- banco de dados;
- CMS;
- blog;
- SPA;
- roteamento client-side;
- React, Vue, Angular, Next.js ou equivalentes;
- Tailwind, Bootstrap ou jQuery;
- GSAP ou Three.js;
- upload de arquivos;
- sistema de autenticação;
- dashboard real de clientes;
- tema claro/escuro selecionável pelo usuário.

---

# 4. Stack e arquitetura

## 4.1 HTML

- HTML5 semântico;
- conteúdo principal presente diretamente no HTML;
- apenas um `h1` principal por página indexável;
- hierarquia lógica de headings;
- links internos em elementos `<a>` normais;
- botões em `<button>` quando houver ação local de interface.

## 4.2 CSS

- CSS3 nativo;
- CSS Custom Properties;
- CSS Grid;
- Flexbox;
- `clamp()`;
- media queries;
- container queries somente quando justificadas;
- transitions e keyframes;
- `prefers-reduced-motion`;
- sem framework CSS.

## 4.3 JavaScript

- JavaScript Vanilla moderno;
- ES Modules;
- JavaScript somente para comportamento e melhoria de experiência;
- conteúdo, navegação e links essenciais não dependem de JS para existir.

## 4.4 Hospedagem

- GitHub Pages;
- publicação a partir da branch `main`;
- domínio próprio quando configurado;
- HTTPS obrigatório;
- sem processo de build obrigatório.

---

# 5. Estrutura física do projeto

```text
/
├── index.html
├── 404.html
├── CNAME
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── README.md
│
├── crescimento-digital/
│   └── index.html
├── sistemas-automacao/
│   └── index.html
├── criacao-de-sites/
│   └── index.html
├── captacao-digital/
│   └── index.html
├── sistemas-sob-medida/
│   └── index.html
├── cases/
│   ├── index.html
│   └── [slug]/
│       └── index.html
├── sobre/
│   └── index.html
├── contato/
│   └── index.html
├── politica-de-privacidade/
│   └── index.html
│
├── landing-pages/
│   └── index.html
├── trafego-pago/
│   └── index.html
├── seo/
│   └── index.html
├── automacoes/
│   └── index.html
│
├── clinicas-medicas/
│   └── index.html
├── psicologos/
│   └── index.html
├── graficas/
│   └── index.html
│
└── assets/
    ├── css/
    │   ├── tokens.css
    │   ├── reset.css
    │   ├── base.css
    │   ├── layout.css
    │   ├── components.css
    │   ├── animations.css
    │   ├── utilities.css
    │   └── pages/
    │       ├── home.css
    │       ├── growth.css
    │       ├── systems.css
    │       ├── services.css
    │       ├── cases.css
    │       └── contact.css
    │
    ├── js/
    │   ├── config.js
    │   ├── main.js
    │   ├── navigation.js
    │   ├── accordion.js
    │   ├── animations.js
    │   ├── forms.js
    │   ├── tracking.js
    │   └── consent.js
    │
    ├── images/
    │   ├── brand/
    │   ├── hero/
    │   ├── founder/
    │   ├── cases/
    │   ├── services/
    │   └── og/
    │
    └── icons/
        ├── ui/
        └── services/
```

**Regra para `CNAME`:** o arquivo só deve existir no repositório quando o domínio personalizado estiver definido/configurado. Não publicar `CNAME` com placeholder.

## 5.1 Prioridade de implementação das rotas

### P0 — lançamento

- `/`
- `/crescimento-digital/`
- `/sistemas-automacao/`
- `/criacao-de-sites/`
- `/captacao-digital/`
- `/automacoes/`
- `/sistemas-sob-medida/`
- `/cases/`
- `/sobre/`
- `/contato/`
- `/politica-de-privacidade/`
- `/404.html`

### P1 — expansão imediata após lançamento

- `/landing-pages/`
- `/trafego-pago/`
- `/seo/`
- `/cases/{slug}/` para cases com material autorizado e suficiente
- `/clinicas-medicas/`
- `/psicologos/`
- `/graficas/`

### P2 — futuro

- novas páginas verticais;
- central de conteúdo/blog se houver capacidade editorial real;
- lead magnets;
- CRM integrado;
- testes A/B avançados.

**Nota de validação:** o PRD apresentava uma tensão entre o RF-010 (“cada produto central deve possuir página própria”) e o roadmap que colocava Automações & Integrações na fase seguinte. Para a versão 1.1 deste FSD, prevalece o requisito funcional explícito: `/automacoes/` é P0. Cases individuais completos permanecem P1, sem impedir a listagem de cases no lançamento.

---

# 6. Política de URLs e caminhos

## 6.1 URLs públicas

Todas as páginas devem utilizar URLs sem `.html`, baseadas em diretórios com `index.html`.

Exemplos:

```text
/criacao-de-sites/
/captacao-digital/
/sistemas-sob-medida/
/cases/sistema-gestao-graficas/
```

## 6.2 Slugs

- minúsculos;
- sem acentos;
- com hífens;
- descritivos;
- sem datas desnecessárias;
- sem parâmetros permanentes.

## 6.3 Caminhos de assets

A implementação deve evitar dependência de rotas geradas por JavaScript.

Em produção com domínio próprio, os links internos e assets podem utilizar caminhos absolutos a partir da raiz (`/assets/...`, `/cases/...`).

Antes da ativação do domínio próprio, a validação principal deve ocorrer por servidor local apontando para a raiz do repositório, evitando que diferenças de subdiretório do endereço temporário do GitHub Pages sejam confundidas com erro de produção.

O lançamento público ocorrerá no domínio oficial `https://www.inflowia.com.br`. A URL temporária de projeto do GitHub Pages não é ambiente oficial de homologação e não deve orientar a política final de caminhos.

---

# 7. Design System implementável

## 7.1 Tokens principais

O `tokens.css` deve iniciar com os valores já definidos no Design System visual da InFlowIA:

```css
:root {
  --bg: #07131F;
  --bg-2: #0A1928;
  --surface: #0E2234;
  --surface-2: #122B42;

  --card: rgba(17, 43, 66, .74);
  --card-light: #F6F9FC;

  --text: #F7FBFF;
  --muted: #9DB0C3;
  --ink: #0E1B27;
  --ink-muted: #607184;

  --primary: #176BFF;
  --primary-2: #0A58D6;
  --cyan: #16D8E8;
  --cyan-2: #7AF2F7;
  --silver: #AEB8C4;

  --success: #22C55E;
  --warning: #F59E0B;
  --danger: #EF4444;
  --info: #38BDF8;

  --border: rgba(164, 196, 224, .16);
  --border-light: #DCE6EF;

  --gradient-brand: linear-gradient(135deg, #176BFF 0%, #16D8E8 100%);
  --gradient-dark: linear-gradient(135deg, #0A1928 0%, #0D2A43 55%, #0A1928 100%);

  --shadow-sm: 0 8px 24px rgba(0, 0, 0, .18);
  --shadow-md: 0 16px 40px rgba(0, 0, 0, .26);
  --shadow-glow: 0 0 0 1px rgba(22, 216, 232, .16), 0 0 38px rgba(23, 107, 255, .18);

  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 32px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;

  --content-max: 1180px;
}
```

## 7.2 Tipografia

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

Não carregar fonte externa obrigatória na V1.

## 7.3 Direção visual

- base escura navy;
- azul/ciano derivados do logo;
- gradientes usados com moderação;
- superfícies com profundidade;
- glassmorphism moderado;
- bento grids;
- elementos de dashboard;
- mockups reais;
- fluxos de automação;
- ícones premium em SVG;
- fundos com grid, glow e formas derivadas do símbolo;
- linguagem SaaS/B2B moderna, sem estética hacker ou robôs genéricos.

## 7.4 Tema

A V1 terá uma identidade visual fixa. Não implementar seletor de tema claro/escuro.

Seções claras podem ser utilizadas como recurso de composição, mas não representam um modo de tema alternativo.

---

# 8. Componentes globais

Além dos componentes funcionais abaixo, o Design System deverá prever primitivas visuais reutilizáveis para evitar implementação ad hoc:

- `Badge`;
- `BentoCard`;
- `KPICard`;
- `SimpleChart` em SVG/CSS para visualizações demonstrativas;
- `TestimonialCard`, utilizado somente quando houver depoimento real e autorizado.

Essas primitivas não obrigam a existência de conteúdo fictício e podem permanecer sem uso em páginas P0 quando não houver necessidade editorial.

## 8.1 `Header`

### Estrutura

- logo horizontal;
- navegação principal;
- CTA “Falar com a InFlowIA”;
- botão de menu no mobile.

### Links

1. Início
2. Crescimento Digital
3. Sistemas & Automação
4. Cases
5. Sobre
6. Contato

### Comportamento desktop

- navegação horizontal;
- CTA destacado;
- item da página atual com `aria-current="page"`.

### Comportamento mobile

- botão com `aria-expanded` e `aria-controls`;
- menu fechado por padrão;
- abre painel de navegação;
- `Escape` fecha;
- clique em link fecha;
- foco permanece navegável por teclado;
- fundo não deve gerar scroll horizontal;
- CTA permanece acessível dentro do menu.

### Critérios de aceitação

- todos os links funcionam;
- header não cobre conteúdo ao navegar por âncora;
- foco visível;
- menu funciona sem mouse;
- estado aberto/fechado é anunciado por `aria-expanded`.

---

## 8.2 `Footer`

### Conteúdo mínimo

- logo/nome InFlowIA;
- mensagem curta da marca;
- links principais;
- links das soluções centrais;
- contato comercial;
- redes sociais quando definidas;
- link para Política de Privacidade;
- copyright.

### Regra

Não exibir links ainda inexistentes ou redes sem perfil oficial.

---

## 8.3 `Button`

Variantes:

- primário;
- secundário;
- ghost/textual;
- WhatsApp integrado à linguagem visual da marca.

Estados:

- default;
- hover;
- focus-visible;
- active;
- disabled;
- loading quando usado no formulário.

Tamanho mínimo de área interativa no mobile deve ser confortável para toque.

---

## 8.4 `SectionHeader`

Campos:

- eyebrow opcional;
- `h2` ou heading correspondente;
- texto de apoio;
- CTA opcional.

Não utilizar `h1` fora do hero principal da página.

---

## 8.5 `ServiceCard`

Usado para as quatro soluções centrais.

Conteúdo:

- ícone premium;
- título;
- benefício principal;
- descrição curta;
- CTA/link.

Interação:

- leve elevação;
- borda/glow controlado;
- animação do ícone;
- todo o card pode ser clicável quando a semântica permanecer correta.

---

## 8.6 `PremiumIcon`

- SVG próprio;
- 58 × 58 px como referência desktop;
- container arredondado;
- gradiente azul/ciano;
- glow discreto;
- grid/textura interna leve;
- não utilizar emojis.

Ícones mínimos:

- Site Empresarial;
- Captação Digital;
- Automações;
- Sistemas;
- SEO;
- Landing Page;
- Tráfego;
- Integração;
- Suporte;
- Processo;
- Dashboard;
- App.

---

## 8.7 `CaseCard`

Campos:

- imagem/mockup;
- nome do projeto;
- categoria;
- resumo do problema/solução;
- CTA “Ver case” quando houver página individual.

Estados:

- sem métricas: apresentar solução, não números fictícios;
- com métricas autorizadas: exibir apenas números comprovados;
- sem autorização de nome/logo: utilizar descrição genérica autorizada.

---

## 8.8 `CaseGallery`

- screenshots responsivos;
- `<figure>` e `<figcaption>` quando houver legenda relevante;
- lightbox não é requisito da V1;
- imagens abaixo da dobra usam lazy loading.

---

## 8.9 `BrowserMockup`

Componente puramente visual para mostrar sites reais.

Regras:

- não simular navegador interativo;
- não depender de JS;
- screenshot deve permanecer legível;
- texto essencial do case deve existir fora da imagem.

---

## 8.10 `SmartphoneMockup`

Usado para apps e visualizações mobile.

Regras equivalentes ao `BrowserMockup`.

---

## 8.11 `DashboardPanel`

Elemento visual para hero e seções tecnológicas.

Pode conter:

- KPIs demonstrativos;
- gráfico SVG;
- status;
- cards flutuantes;
- fluxo.

### Regra crítica

Quando números forem ilustrativos, devem ser tratados visualmente como demonstração e não como resultado de cliente.

Em páginas de case, números só podem ser exibidos se forem reais e autorizados.

---

## 8.12 `Workflow`

Representa etapas ou integrações.

Exemplos:

```text
Formulário → CRM → WhatsApp → Equipe
```

ou

```text
Anúncio → Landing Page → Lead → WhatsApp
```

Implementação:

- HTML + CSS + SVG;
- nodes semanticamente simples;
- linhas animadas somente quando não houver `prefers-reduced-motion`.

---

## 8.13 `ProcessSteps`

Usado para processos em 4 etapas.

Estrutura-base:

1. Entendemos o problema
2. Definimos a solução
3. Implementamos
4. Acompanhamos

No mobile, empilhar verticalmente.

---

## 8.14 `PricingCard`

Uso apenas em ofertas com preço de entrada aprovado.

### Site Essencial

- “a partir de R$ 990”;
- escopo resumido;
- CTA.

### Site Empresarial

- “a partir de R$ 1.500”;
- escopo resumido;
- CTA.

Não usar pricing cards com preço fixo para sistemas ou automações complexas.

---

## 8.15 `FAQAccordion`

Estrutura:

- botão por pergunta;
- painel de resposta associado;
- `aria-expanded`;
- `aria-controls`;
- conteúdo presente no DOM;
- sem necessidade de JavaScript para indexação do texto.

Comportamento:

- uma ou mais respostas podem ficar abertas; a V1 não exige exclusividade;
- clique/Enter/Espaço alternam estado;
- `prefers-reduced-motion` respeitado.

---

## 8.16 `CTASection`

Conteúdo padrão:

- título;
- texto curto;
- CTA WhatsApp;
- CTA de formulário/avaliação quando aplicável.

Não utilizar contadores regressivos, urgência falsa ou escassez artificial.

---

## 8.17 `LeadForm`

Definido em detalhe na seção 16 deste FSD.

---

## 8.18 `ConsentBanner`

Definido em detalhe na seção 19.

---

# 9. Navegação global e jornada

## 9.1 Jornada “Quero crescer”

```text
Home
↓
Crescimento Digital
↓
Site Empresarial OU Captação Digital
↓
Case relacionado
↓
WhatsApp ou formulário
```

## 9.2 Jornada “Quero operar melhor”

```text
Home
↓
Sistemas & Automação
↓
Automações OU Sistemas Sob Medida
↓
Case relacionado
↓
Triagem via WhatsApp ou formulário
```

## 9.3 Regra de navegação

O visitante nunca deve precisar conhecer a stack técnica para escolher a solução.

O site deve organizar navegação por problema e resultado, não por tecnologia utilizada.

---

# 10. Especificação da Home `/`

## 10.1 Objetivo

Explicar a proposta da InFlowIA em poucos segundos, conduzir o visitante para a frente correta e gerar confiança/conversão.

## 10.2 Ordem das seções

1. Header
2. Hero
3. Dois caminhos: crescer / operar melhor
4. Problemas que resolvemos
5. Quatro soluções centrais
6. Diferenciais
7. Cases em destaque
8. Como trabalhamos
9. Para quem é a InFlowIA
10. Fundador
11. FAQ
12. CTA final
13. Footer

## 10.3 Hero

### H1 obrigatório

> Tecnologia para sua empresa crescer e operar melhor.

### Texto-base

> Sites, aquisição digital, sistemas e automações para pequenas empresas que querem gerar mais oportunidades e simplificar sua operação.

### CTAs

- primário: `Falar com a InFlowIA` → WhatsApp;
- secundário: `Conhecer soluções` → âncora da seção de soluções.

### Visual

Composição tecnológica que represente crescimento + operação:

- painel central;
- card de lead;
- card de processo concluído;
- gráfico/indicador ilustrativo;
- fluxo ou conexão;
- elementos derivados do logo.

Nenhum número ilustrativo deve ser apresentado como case real.

### Tracking

- `cta_click` no CTA secundário;
- `whatsapp_click` no CTA primário.

---

## 10.4 Dois caminhos

### Card “Quero crescer”

Conteúdo:

- Site Empresarial;
- Captação Digital;
- referência a Landing Pages, Tráfego e SEO como capacidades relacionadas.

Destino principal:

`/crescimento-digital/`

### Card “Quero operar melhor”

Conteúdo:

- Automações & Integrações;
- Sistemas Sob Medida.

Destino principal:

`/sistemas-automacao/`

---

## 10.5 Problemas

Título-base:

> Qual problema sua empresa precisa resolver?

Cards:

1. presença digital fraca;
2. dificuldade para gerar oportunidades;
3. processos manuais demais;
4. sistemas/ferramentas que não acompanham a operação.

Cada card deve direcionar para uma das quatro soluções, sem criar novas ofertas.

---

## 10.6 Soluções centrais

Exibir quatro `ServiceCard`:

1. Site Empresarial → `/criacao-de-sites/`
2. Captação Digital → `/captacao-digital/`
3. Automações & Integrações → `/automacoes/`
4. Sistemas Sob Medida → `/sistemas-sob-medida/`

---

## 10.7 Diferenciais

Usar somente os diferenciais aprovados:

1. Solução antes da ferramenta;
2. Estrutura enxuta e eficiente;
3. Crescimento e operação em um mesmo parceiro;
4. Atendimento próximo e participação direta do fundador.

Não substituir por clichês como “excelência”, “inovação” ou “qualidade”.

---

## 10.8 Cases em destaque

Prioridade inicial:

1. Maravilha Recreação — tráfego pago;
2. Blog/portal de viagens — site de grande porte + SEO;
3. Sistema de gestão e orçamentos para gráficas digitais;
4. Aplicação de gestão para clínicas médicas.

Regra:

- publicar apenas o que estiver autorizado;
- se um case não estiver autorizado, substituir por outro case aprovado sem alterar a estrutura da seção.

CTA:

`Ver todos os cases` → `/cases/`

Tracking:

- `case_view` quando uma página individual de case estiver publicada;
- `cta_click` em “Ver todos os cases”.

---

## 10.9 Como trabalhamos

Exibir 4 etapas:

1. Entendemos o problema;
2. Definimos a solução;
3. Implementamos;
4. Acompanhamos.

Não adicionar etapas comerciais não previstas.

---

## 10.10 Para quem é a InFlowIA

Texto institucional deve manter a marca horizontal.

Segmentos que podem ser citados:

- empresas de serviços;
- clínicas e profissionais de saúde;
- escritórios;
- gráficas e empresas B2B;
- negócios locais.

Não afirmar especialização exclusiva em um único nicho.

---

## 10.11 Fundador

Conteúdo mínimo:

- foto real;
- nome: André Blos Aliatti;
- papel: fundador e responsável pela estratégia e execução técnica;
- descrição curta;
- link para site pessoal, se mantido como canal oficial.

Não criar equipe, cargos ou estrutura inexistentes.

---

## 10.12 FAQ da Home

Perguntas mínimas:

1. Vocês atendem empresas de todo o Brasil?
2. Quanto custa desenvolver um site?
3. Quanto custa um sistema sob medida?
4. Posso contratar apenas tráfego pago?
5. Vocês também fazem manutenção e suporte?
6. Como funciona o diagnóstico de sistemas e automações?

As respostas finais devem refletir as faixas e regras comerciais aprovadas, sem promessa de resultado garantido.

---

## 10.13 CTA final

Título-base:

> Vamos entender o que sua empresa precisa?

Texto-base:

> Conte brevemente seu objetivo. Avaliamos o cenário e indicamos a solução que faz mais sentido para o momento da sua empresa.

CTAs:

- WhatsApp;
- link/âncora para formulário ou `/contato/`.

---

# 11. Página `/crescimento-digital/`

## 11.1 Objetivo

Apresentar Crescimento Digital como solução integrada, sem transformar a página em catálogo de serviços.

## 11.2 Estrutura

1. Header
2. Hero
3. Problemas de crescimento digital
4. Site Empresarial
5. Captação Digital
6. Landing Pages
7. Tráfego Pago
8. SEO/presença orgânica como complemento
9. Cases relacionados
10. Processo
11. FAQ
12. CTA
13. Footer

## 11.3 Hero

Mensagem deve reforçar que presença digital, página e tráfego precisam trabalhar em conjunto para gerar oportunidades.

CTA primário: WhatsApp com mensagem contextual de Crescimento Digital.

## 11.4 Soluções

### Site Empresarial

Resumo + link para `/criacao-de-sites/`.

### Captação Digital

Resumo + link para `/captacao-digital/`.

### Landing Pages

Resumo. Enquanto `/landing-pages/` não estiver publicada, direcionar para `/captacao-digital/` ou seção correspondente.

### Tráfego Pago

Resumo. Enquanto `/trafego-pago/` não estiver publicada, direcionar para `/captacao-digital/`.

### SEO

Apresentar como complemento. Enquanto `/seo/` não estiver publicada, não criar link quebrado.

### Complementos de Crescimento Digital

A página pode apresentar, em um bloco secundário e sem competir com as ofertas centrais:

- Google Business Profile;
- criação/adaptação de criativos para campanhas;
- manutenção de site;
- hospedagem gerenciada de sites quando aplicável;
- social media apenas como complemento, nunca como produto central.

Esses itens não exigem páginas próprias na V1. O objetivo é preservar a cobertura do portfólio aprovado sem transformar a página em catálogo.

## 11.5 Cases

Priorizar cases de Crescimento Digital autorizados:

- Maravilha Recreação;
- blog/portal de viagens;
- Conectar Precatórios;
- projeto de psicologia;
- PrintGráfik.

## 11.6 Tracking

- `service_view` com `service = crescimento_digital`;
- `whatsapp_click`;
- `cta_click`;
- `case_view` ao abrir case.

---

# 12. Página `/criacao-de-sites/`

## 12.1 Objetivo

Converter visitantes com intenção de contratar um site profissional.

## 12.2 Ordem das seções

1. Hero
2. Problema/benefício
3. Comparação Site Essencial × Site Empresarial
4. O que está incluído
5. Processo de criação
6. Exemplos/cases
7. FAQ
8. CTA + formulário curto

## 12.3 Hero

Mensagem deve priorizar confiança, presença profissional e geração de contato.

Não usar stack técnica como argumento principal.

## 12.4 Planos

### Site Essencial

Exibir:

- a partir de R$ 990;
- até 3 páginas;
- responsivo;
- estrutura visual padronizada com personalização;
- WhatsApp/formulário;
- SEO técnico básico;
- 1 rodada de ajustes;
- conteúdo fornecido pelo cliente ou com ajustes leves;
- prazo reduzido.

### Site Empresarial

Exibir:

- a partir de R$ 1.500;
- até 5 páginas no escopo-base;
- estrutura mais personalizada;
- apoio na organização do conteúdo/copy;
- responsividade;
- SEO on-page básico;
- Analytics;
- Search Console;
- formulários e CTAs;
- revisões controladas.

### Regra

Não apresentar os preços como garantia para qualquer escopo.

Usar sempre “a partir de”.

## 12.5 Cases recomendados

- PrintGráfik;
- blog/portal de viagens;
- projeto de psicologia;
- outros sites autorizados.

## 12.6 Formulário

`interest` pré-selecionado como `site`.

## 12.7 Tracking

- `service_view` = `site_empresarial`;
- `whatsapp_click`;
- `form_start`;
- `form_submit`;
- `cta_click`.

---

# 13. Página `/captacao-digital/`

## 13.1 Objetivo

Vender estrutura de aquisição, não apenas gestão de anúncios.

## 13.2 Mensagem central

> Não basta gerar cliques. É preciso criar um caminho para transformar tráfego em oportunidades.

## 13.3 Ordem das seções

1. Hero
2. Problema
3. Fluxo visual da captação
4. O que compõe a solução
5. Como funciona o primeiro ciclo
6. Regras comerciais
7. Cases
8. Processo
9. FAQ
10. CTA + formulário

## 13.4 Fluxo visual

```text
Anúncio
↓
Landing Page
↓
Mensuração
↓
WhatsApp/Formulário
↓
Oportunidade
```

Não incluir “Venda” como resultado garantido do serviço.

## 13.5 Componentes da oferta

- landing page de conversão;
- configuração de mensuração;
- Google Ads ou Meta Ads conforme escopo;
- eventos;
- WhatsApp/formulário;
- lançamento;
- acompanhamento;
- otimização recorrente.

## 13.6 Regras comerciais e visibilidade de preço

Devem ficar claros publicamente:

- implantação inicial conforme proposta;
- contrato inicial de 3 meses;
- verba de mídia separada e paga pelo cliente;
- ausência de promessa de número fixo de leads ou vendas.

Referências comerciais internas atuais:

- gestão recorrente: R$ 750/mês;
- implantação: R$ 1.500–1.800.

Na P0, esses valores são exclusivamente internos e não devem aparecer publicamente. A página deve funcionar integralmente sem exibir preço. Qualquer publicação futura exige nova aprovação editorial explícita.

## 13.7 Case prioritário

Maravilha Recreação, desde que métricas e materiais estejam autorizados.

## 13.8 Formulário

`interest = captacao`.

## 13.9 Tracking

- `service_view` = `captacao_digital`;
- `whatsapp_click`;
- `form_start`;
- `form_submit`;
- `cta_click`.

---

# 14. Página `/sistemas-automacao/`

## 14.1 Objetivo

Apresentar a frente tecnológica em linguagem empresarial.

## 14.2 Hero

Mensagem-base:

> Menos processo manual. Mais controle, eficiência e tecnologia adequada à sua operação.

## 14.3 Ordem das seções

1. Hero
2. Problemas operacionais comuns
3. Automações & Integrações
4. Sistemas Sob Medida
5. Fluxos/exemplos
6. Cases
7. Como funciona triagem e diagnóstico
8. Suporte e evolução
9. FAQ
10. CTA

## 14.4 Problemas

- tarefas repetitivas;
- dados copiados manualmente;
- planilhas desconectadas;
- formulários sem fluxo;
- CRM não atualizado;
- relatórios manuais;
- ferramentas que não conversam;
- sistemas prontos que não acompanham o processo.

## 14.5 Automações

Resumo da solução e exemplos comerciais/operacionais.

A rota `/automacoes/` é obrigatória na P0. O CTA desta seção deve apontar para `/automacoes/`.

## 14.6 Sistemas Sob Medida

Resumo + link para `/sistemas-sob-medida/`.

## 14.7 Cases

Priorizar:

- sistema de gestão e orçamentos para gráficas digitais;
- plataforma de diaristas + aplicativo;
- aplicação de gestão para clínicas médicas.

## 14.8 Suporte e evolução

Apresentar existência de suporte/evolução recorrente sem criar plano ilimitado.

Referência comercial interna atual: R$ 350–450/mês, com R$ 390 como referência de entrada.

Preço não deve ser publicado por padrão nesta página; só pode aparecer após aprovação editorial específica.

## 14.9 Tracking

- `service_view` = `sistemas_automacao`;
- `whatsapp_click`;
- `cta_click`;
- `case_view`.

---

# 15. Página `/sistemas-sob-medida/`

## 15.1 Objetivo

Atrair empresas com necessidade real de software próprio e filtrar projetos incompatíveis.

## 15.2 Mensagem central

> Quando o software pronto não acompanha sua operação, desenvolvemos a solução adequada ao seu negócio.

## 15.3 Ordem das seções

1. Hero
2. Quando um sistema próprio faz sentido
3. Exemplos de soluções
4. Processo comercial e técnico
5. Triagem × diagnóstico
6. Cases
7. Implantação
8. Suporte e evolução
9. FAQ
10. CTA/formulário

## 15.4 Quando faz sentido

Exemplos aprovados:

- processos manuais;
- múltiplas planilhas;
- controles duplicados;
- regras de negócio específicas;
- sistemas prontos que não atendem a operação;
- necessidade de centralizar processos e dados.

## 15.5 Exemplos de solução

- sistemas internos;
- portais;
- dashboards;
- aplicações web;
- aplicativos quando necessários;
- integrações;
- módulos específicos.

Não transformar a lista em catálogo de tecnologias.

## 15.6 Processo

### Etapa 1 — Triagem gratuita

- conversa curta;
- objetivo: entender empresa, problema, urgência, orçamento aproximado e fit;
- não inclui levantamento técnico detalhado.

### Etapa 2 — Diagnóstico detalhado quando necessário

Pode ser pago quando envolver:

- mapeamento de fluxos;
- regras de negócio;
- definição detalhada de escopo;
- desenho de solução;
- documentação necessária para proposta confiável.

Referência comercial **interna** atual: R$ 300–1.200 conforme complexidade. Não exibir automaticamente esse valor no conteúdo público.

### Etapa 3 — Proposta

- escopo;
- investimento;
- prazo;
- condições;
- suporte/evolução quando aplicável.

### Etapa 4 — Desenvolvimento e implantação

Sem promessa pública de prazo fixo sem escopo.

### Etapa 5 — Suporte e evolução

Recorrência baseada em valor real:

- suporte;
- correções;
- acompanhamento técnico;
- evolução limitada conforme contrato.

Não prometer alterações ilimitadas.

## 15.7 Infraestrutura e hospedagem da solução

A página deve explicar, de forma simples, que infraestrutura e hospedagem dos sistemas são terceirizadas em provedores adequados ao projeto.

Regras de comunicação:

- a InFlowIA não precisa operar servidor físico próprio;
- provedor e custo de infraestrutura são definidos conforme a solução;
- sempre que viável, a conta/infraestrutura deve permanecer vinculada ao cliente;
- a InFlowIA pode administrar tecnicamente a infraestrutura enquanto houver contrato;
- custo de infraestrutura não deve ser apresentado como se fosse mensalidade obrigatória de licença do software.

Não citar provedor específico sem que ele tenha sido definido para o projeto.

## 15.8 Preço

Não exibir preço fixo de sistema na V1.

Faixa **interna** atual: R$ 5.000–8.000 para projetos-alvo iniciais; projetos maiores sob orçamento.

## 15.9 Formulário

`interest = sistema`.

O formulário geral da V1 permanece curto. A qualificação detalhada multi-step fica para P1.

## 15.10 Tracking

- `service_view` = `sistemas_sob_medida`;
- `whatsapp_click`;
- `form_start`;
- `form_submit`;
- `case_view`.

---

# 16. Formulários

## 16.1 Provedor

Formspree será o backend externo da V1.

A conta e o endpoint ainda precisam ser criados e configurados antes da publicação. O desenvolvimento pode usar o placeholder abaixo, sem simular envio bem-sucedido em produção.

Placeholder técnico:

```text
[FORMSPREE_ENDPOINT]
```

Nenhuma credencial secreta será armazenada no frontend.

## 16.2 Formulário geral de contato

Campos visíveis mínimos:

| Campo | Tipo | Obrigatório | Regra |
|---|---|---:|---|
| Nome | text | Sim | 2–80 caracteres |
| Empresa | text | Sim | 2–120 caracteres |
| WhatsApp | tel | Sim | aceitar máscara visual sem impedir números válidos |
| Interesse | select | Sim | valores aprovados abaixo |
| Problema/objetivo | textarea | Sim | 10–1500 caracteres |

Valores de `interest`:

```text
site
captacao
automacao
sistema
nao_sei
```

Rótulos visíveis:

- Site
- Captação de clientes
- Automação
- Sistema
- Não sei ainda

## 16.3 Campos ocultos

Quando disponíveis:

```text
page_url
page_type
service
utm_source
utm_medium
utm_campaign
utm_content
utm_term
```

Não armazenar informação sensível.

## 16.4 Estados do formulário

### `idle`

- formulário editável;
- botão habilitado.

### `sending`

- botão desabilitado;
- label muda para estado de envio;
- impedir submissão duplicada.

### `success`

- mostrar mensagem clara;
- disparar `form_submit` uma única vez;
- não redirecionar automaticamente para WhatsApp.

### `error`

- mostrar mensagem clara;
- preservar campos quando possível;
- permitir nova tentativa;
- oferecer WhatsApp como alternativa.

## 16.5 Validação

Camadas:

1. atributos HTML (`required`, `maxlength`, tipos);
2. validação complementar em JavaScript;
3. validação/tratamento do Formspree.

Mensagens de erro devem ser específicas e associadas ao campo.

## 16.6 `form_start`

Disparar uma única vez por carregamento de página quando o usuário interagir pela primeira vez com um campo do formulário.

## 16.7 Formulário em páginas de serviço

Pode reutilizar o formulário geral com `interest` pré-selecionado conforme a página.

Não duplicar lógica JavaScript.

## 16.8 Qualificação avançada

Multi-step para tecnologia é P1, não requisito de lançamento.

Campos possíveis já aprovados para evolução:

- tipo de empresa;
- tamanho aproximado;
- problema atual;
- ferramentas utilizadas;
- urgência;
- faixa de investimento.

Não implementar na V1 P0 sem nova validação.

---

# 17. WhatsApp

## 17.1 Configuração

`assets/js/config.js`:

```js
export const CONTACT = {
  whatsappNumber: "5551999429127",
  email: "[EMAIL_COMERCIAL_PENDENTE]"
};
```

Número deve usar formato internacional sem caracteres especiais no link.

## 17.2 Mensagens contextuais

### Home

```text
Olá, vim pelo site da InFlowIA e gostaria de entender qual solução faz sentido para minha empresa.
```

### Crescimento Digital

```text
Olá, vim pela página de Crescimento Digital da InFlowIA e gostaria de melhorar a presença e a captação da minha empresa.
```

### Site Empresarial

```text
Olá, vim pela página de criação de sites da InFlowIA e gostaria de conversar sobre um site para minha empresa.
```

### Captação Digital

```text
Olá, vim pela página de Captação Digital da InFlowIA e gostaria de conversar sobre geração de oportunidades para minha empresa.
```

### Sistemas & Automação

```text
Olá, vim pela página de Sistemas & Automação da InFlowIA e gostaria de entender como melhorar um processo da minha empresa.
```

### Automações & Integrações

```text
Olá, vim pela página de Automações & Integrações da InFlowIA e gostaria de automatizar ou integrar um processo da minha empresa.
```

### Sistemas Sob Medida

```text
Olá, vim pela página de Sistemas Sob Medida da InFlowIA e gostaria de conversar sobre um sistema para minha operação.
```

### Case

Mensagem pode acrescentar o nome do case:

```text
Olá, vi o case [CASE_NAME] no site da InFlowIA e gostaria de conversar sobre um projeto semelhante.
```

## 17.3 Função

Uma única função deve construir URL de WhatsApp com `encodeURIComponent()`.

## 17.4 Tracking

Todo CTA de WhatsApp deve conter metadados para `whatsapp_click`:

- `page_type`;
- `service` quando aplicável;
- `cta_location`;
- `cta_label`.

---

# 18. Analytics e tracking

## 18.1 Ferramentas

- Google Tag Manager;
- Google Analytics 4;
- Google Ads somente quando houver campanha;
- Meta Pixel somente quando houver campanha.

## 18.2 Eventos da V1

### `whatsapp_click`

Disparado ao clicar em link de WhatsApp.

Parâmetros:

```text
page_type
service
cta_location
cta_label
```

### `form_start`

Parâmetros:

```text
page_type
service
form_id
```

### `form_submit`

Somente após confirmação de sucesso do Formspree.

Parâmetros:

```text
page_type
service
form_id
lead_source
```

### `service_view`

Disparado uma vez ao carregar página central de serviço.

Parâmetros:

```text
service
page_path
```

### `case_view`

Disparado uma vez ao carregar case individual.

Parâmetros:

```text
case_name
case_category
page_path
```

### `cta_click`

Para CTAs relevantes que não sejam WhatsApp ou envio de formulário.

Parâmetros:

```text
cta_label
cta_location
destination
destination_type
```

Para links de e-mail ou telefone exibidos no site, utilizar `cta_click` com `destination_type = email` ou `destination_type = phone`, atendendo ao rastreamento condicional previsto no PRD sem criar evento adicional desnecessário.

## 18.3 Convenção no HTML

Elementos rastreáveis podem usar:

```html
<a
  href="..."
  data-track-event="cta_click"
  data-track-label="Conhecer soluções"
  data-track-location="hero"
  data-track-destination="#solucoes"
>
  Conhecer soluções
</a>
```

## 18.4 UTM

Ao carregar página:

- ler `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`;
- manter apenas durante a sessão/navegação necessária à atribuição do formulário;
- não armazenar dados pessoais;
- preencher campos ocultos antes de envio.

## 18.5 Falha de analytics

O site deve continuar totalmente funcional se GTM/GA4 falharem ou estiverem bloqueados.

## 18.6 Limite da mensuração do site

A camada técnica da V1 mede aquisição e conversões ocorridas no site, incluindo origem/UTMs, cliques e formulários.

Os indicadores de negócio previstos no PRD que acontecem depois do lead — por exemplo:

- lead qualificado;
- reunião;
- proposta;
- venda;
- ticket médio;
- CAC;
- receita originada pelo site;
- receita recorrente originada pelo site;

**não serão calculados automaticamente pelo frontend/GA4 na V1**.

Esses dados deverão ser acompanhados externamente pela operação comercial (CRM, planilha ou processo equivalente). O site deve preservar `lead_source` e UTMs no envio do formulário para permitir associação posterior.

Integração automática com CRM permanece fora do escopo P0.

---

# 19. Consentimento e privacidade técnica

## 19.1 Categorias

- necessárias;
- analytics;
- marketing.

## 19.2 Estado inicial

Antes da escolha do usuário:

- cookies/armazenamento necessários: permitidos;
- analytics: não presumidos como autorizados;
- marketing: não presumido como autorizado.

## 19.3 Interface mínima

Banner com:

- texto final pendente de aprovação legal;
- ação para aceitar opcionais;
- ação para recusar opcionais;
- ação para gerenciar preferências.

Painel de preferências com:

- necessárias — sempre ativas;
- analytics — configurável;
- marketing — configurável.

## 19.4 Persistência

Persistir somente preferências não sensíveis, por exemplo:

```text
inflowia_consent_v1
```

em `localStorage`.

## 19.5 Alteração posterior

O footer deve oferecer um link/botão “Preferências de privacidade” quando o mecanismo de consentimento estiver ativo.

## 19.6 Consent Mode

Quando GTM/GA4 estiverem configurados, o mecanismo deve comunicar os estados correspondentes ao Google Consent Mode.

## 19.7 Conteúdo jurídico

O FSD não define validade jurídica dos textos.

Antes do lançamento devem estar aprovados:

- Política de Privacidade;
- texto do banner;
- descrição das categorias;
- tratamento de dados do formulário.

---

# 20. Página `/cases/`

## 20.1 Objetivo

Demonstrar capacidade real sem depender de métricas inventadas.

## 20.2 Estrutura

1. Hero
2. Introdução
3. Grupo Crescimento Digital
4. Grupo Sistemas & Automação
5. CTA final

A V1 não exige filtro JavaScript.

## 20.3 Cases identificados

### Crescimento Digital

- Maravilha Recreação;
- blog/portal de viagens;
- Conectar Precatórios;
- projeto de psicologia;
- PrintGráfik.

### Sistemas & Automação

- sistema de gestão e orçamentos para gráficas digitais;
- plataforma de diaristas + aplicativo;
- aplicação de gestão para clínicas médicas.

## 20.4 Regra de autorização

Cada item deve possuir status editorial antes da publicação:

```text
name_authorized: yes/no
logo_authorized: yes/no
screenshots_authorized: yes/no
metrics_authorized: yes/no
testimonial_authorized: yes/no
```

Esse status pode ser controlado em checklist de produção; não exige banco de dados.

---

# 21. Template `/cases/{slug}/`

## 21.1 Estrutura

1. Breadcrumb
2. Hero do case
3. Contexto
4. Problema
5. Solução
6. O que a InFlowIA fez
7. Funcionalidades/entregas relevantes
8. Resultado quando mensurável
9. Galeria/mockups
10. CTA relacionado
11. Cases relacionados opcionalmente por categoria, sem algoritmo dinâmico

## 21.2 Hero

Campos:

- nome autorizado ou descrição genérica;
- categoria;
- resumo;
- imagem principal/mockup.

## 21.3 Resultado

Se não houver dado autorizado:

- omitir KPI;
- explicar objetivo e solução qualitativamente.

Não criar placeholders como “+40% de leads”.

## 21.4 SEO

Cada case deve ter:

- title próprio;
- description própria;
- canonical;
- OG image específica quando disponível;
- breadcrumb;
- `case_view`.

---

# 22. Página `/sobre/`

## 22.1 Objetivo

Apresentar a empresa e o fundador sem criar aparência de estrutura maior que a real.

## 22.2 Estrutura

1. Hero institucional
2. Por que a InFlowIA existe
3. Crescer e operar melhor
4. Como trabalhamos
5. Fundador
6. Capacidades
7. Atendimento nacional / Porto Alegre como base
8. CTA

## 22.3 Fundador

Conteúdo deve deixar claro:

- André é fundador;
- participa da estratégia;
- é responsável técnico principal;
- acompanha projetos relevantes.

## 22.4 Equipe

Não exibir equipe fictícia.

Se colaboradores/parceiros forem apresentados no futuro, somente com vínculo e descrição verdadeiros.

---

# 23. Página `/contato/`

## 23.1 Objetivo

Oferecer dois caminhos de conversão:

1. WhatsApp;
2. formulário.

## 23.2 Estrutura

1. Hero curto
2. Card WhatsApp
3. LeadForm
4. informações de atendimento
5. FAQ curta opcional apenas se reutilizar perguntas relevantes já aprovadas

## 23.3 Formulário

Usar `LeadForm` geral.

## 23.4 Dados

Não exibir endereço físico se não houver endereço comercial que deva ser publicado.

Atendimento nacional pode ser informado.

---

# 24. Página `/politica-de-privacidade/`

## 24.1 Objetivo

Publicar o texto jurídico final aprovado para o tratamento de dados do site.

## 24.2 Implementação

- página HTML estática;
- tipografia focada em leitura;
- índice interno opcional somente se o texto final justificar;
- data/versão visível se fornecida no texto jurídico;
- link no footer;
- não usar linguagem ou cláusulas inventadas pelo FSD.

## 24.3 Conteúdo

O conteúdo legal permanece pendente de aprovação antes do lançamento.

---

# 25. Página `404.html`

## 25.1 Conteúdo

- identidade InFlowIA;
- mensagem clara de página não encontrada;
- link para Home;
- links para Crescimento Digital e Sistemas & Automação;
- CTA WhatsApp.

## 25.2 Regra

Não redirecionar automaticamente para Home.

## 25.3 Observação sobre 500

A V1 é estática no GitHub Pages e não possui backend próprio onde uma página 500 personalizada seja controlada pela aplicação.

O tratamento customizado obrigatório na aplicação é o 404. Falhas de infraestrutura do provedor ficam fora do controle do frontend estático.

---

# 26. Páginas adicionais por intenção

As páginas desta seção compartilham a mesma arquitetura visual e técnica.

- `/landing-pages/`, `/trafego-pago/` e `/seo/` são P1;
- `/automacoes/` é P0 por representar um dos quatro produtos centrais e atender diretamente ao RF-010.

## 26.1 `/landing-pages/`

### Objetivo

Captar intenção específica de criação de landing page.

### Conteúdo mínimo

- diferença entre página institucional e landing page;
- Landing Page Essencial;
- Landing Page de Conversão;
- benefícios;
- processo;
- case relacionado;
- CTA.

### Faixas internas aprovadas

- Essencial: R$ 600–700;
- Conversão: R$ 900–1.200.

A decisão de exibir esses valores publicamente deve ser fechada no conteúdo final da página.

---

## 26.2 `/trafego-pago/`

### Objetivo

Captar demanda específica de Google Ads/Meta Ads sem reduzir a oferta a “mexer em anúncios”.

### Regra

A página deve conduzir para Captação Digital quando a empresa não possuir estrutura adequada de conversão.

### Conteúdo

- Google Ads / Meta Ads conforme necessidade;
- mensuração;
- acompanhamento;
- gestão;
- referência interna atual de R$ 750/mês;
- mídia separada;
- contrato inicial de 3 meses;
- ausência de garantia de resultado comercial específico.

O valor de R$ 750/mês é referência comercial interna e só deve ser exibido publicamente se aprovado no conteúdo final.

---

## 26.3 `/seo/`

### Objetivo

Apresentar SEO como serviço complementar, sem posicioná-lo como centro da marca.

### Escopo de comunicação permitido

- SEO técnico básico;
- on-page;
- pesquisa de palavras-chave;
- otimização de páginas;
- conteúdo para SEO;
- Search Console;
- acompanhamento.

Não prometer ranking ou prazo garantido.

---

## 26.4 `/automacoes/`

### Objetivo

Atrair empresas com tarefas repetitivas e integrações manuais.

### Problemas

- dados copiados;
- planilhas desconectadas;
- relatórios manuais;
- CRM desatualizado;
- formulários sem fluxo;
- ferramentas que não conversam.

### Comunicação

Priorizar economia de tempo, redução de erros e organização.

Faixa interna atual: R$ 1.500–5.000.

Preço não deve ser exibido publicamente por padrão.

### CTA e conversão

- CTA principal: WhatsApp com mensagem contextual de Automações & Integrações;
- formulário curto pode reutilizar o `LeadForm` geral com `interest = automacao`.

### Tracking

- `service_view` com `service = automacoes_integracoes`;
- `whatsapp_click`;
- `form_start` e `form_submit` quando houver formulário;
- `cta_click`.

---

# 27. Landing pages por nicho P1

## 27.1 Regra de marca

As páginas verticais não podem afirmar que a InFlowIA atende exclusivamente aquele nicho.

## 27.2 Template comum

1. Hero específico do segmento
2. Problemas frequentes do segmento
3. Soluções relevantes
4. Case relacionado quando autorizado
5. Processo
6. FAQ específica
7. CTA

## 27.3 `/clinicas-medicas/`

Pode combinar:

- site;
- aquisição;
- automação;
- sistemas.

Pode utilizar case da aplicação de clínica se autorizado.

## 27.4 `/psicologos/`

Pode priorizar:

- Site Empresarial;
- Landing Page;
- Captação Digital;
- SEO/presença orgânica como complemento.

## 27.5 `/graficas/`

Pode combinar:

- site B2B;
- automação;
- sistemas;
- case do sistema de gestão/orçamentos;
- case PrintGráfik quando autorizado.

---

# 28. SEO técnico

## 28.1 Regras globais

Toda página indexável deve possuir:

- `lang="pt-BR"`;
- `<title>` único;
- meta description única;
- canonical absoluto;
- viewport;
- favicon;
- Open Graph;
- H1 único;
- headings hierárquicos;
- links internos rastreáveis;
- conteúdo real em HTML;
- alt text nas imagens informativas.

## 28.2 Padrões de title

Os textos abaixo são defaults de implementação e podem ser refinados editorialmente sem alterar o FSD.

| Rota | Title-base |
|---|---|
| `/` | `InFlowIA | Tecnologia para sua empresa crescer e operar melhor` |
| `/crescimento-digital/` | `Crescimento Digital para Pequenas Empresas | InFlowIA` |
| `/sistemas-automacao/` | `Sistemas e Automação para Pequenas Empresas | InFlowIA` |
| `/criacao-de-sites/` | `Criação de Sites para Empresas | InFlowIA` |
| `/captacao-digital/` | `Captação Digital e Tráfego para Empresas | InFlowIA` |
| `/automacoes/` | `Automações e Integrações para Empresas | InFlowIA` |
| `/sistemas-sob-medida/` | `Sistemas Sob Medida para Empresas | InFlowIA` |
| `/cases/` | `Cases e Projetos | InFlowIA` |
| `/sobre/` | `Sobre a InFlowIA` |
| `/contato/` | `Contato | InFlowIA` |

## 28.3 Canonical

Formato:

```text
https://www.inflowia.com.br/rota/
```

O host canônico oficial é `www.inflowia.com.br`.

## 28.4 Open Graph

Metadados mínimos:

```html
<meta property="og:type" content="website">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:url" content="...">
<meta property="og:image" content="https://www.inflowia.com.br/assets/images/og/...">
```

Cases podem usar imagem específica.

## 28.5 Imagens OG

Referência:

```text
1200 × 630 px
```

P0:

- Home;
- criação de sites;
- captação digital;
- sistemas/automação;
- automações & integrações;
- sistemas sob medida;
- cases.

## 28.6 Structured Data

### Home

- `Organization`;
- `WebSite`.

### Página de serviço

- `Service`;
- `BreadcrumbList` quando houver breadcrumb.

### Case individual

- `BreadcrumbList`.

Não publicar dados estruturados de conteúdo que não exista na página.

## 28.7 Sitemap

Arquivo manual em `/sitemap.xml`.

Incluir somente páginas publicadas, canônicas e indexáveis.

Atualizar quando:

- nova página indexável for publicada;
- URL for removida;
- case individual entrar/sair do ar.

## 28.8 Robots

Exemplo estrutural:

```text
User-agent: *
Allow: /
Sitemap: https://www.inflowia.com.br/sitemap.xml
```

`robots.txt` não é mecanismo de segurança.

## 28.9 Search Console

Configurar após publicação no domínio oficial.

Não é funcionalidade frontend, mas é item obrigatório do lançamento operacional.

---

# 29. Imagens e assets

## 29.1 Prioridade

```text
interface real
>
screenshot real
>
mockup real
>
ilustração própria
>
imagem genérica
```

## 29.2 Formatos

- SVG: logos, ícones, gráficos vetoriais;
- WebP: padrão para screenshots/fotografias quando adequado;
- AVIF: quando houver benefício real;
- PNG: transparência/fidelidade específica;
- JPEG: legado ou caso específico.

## 29.3 Atributos obrigatórios

Imagens informativas:

- `alt` descritivo;
- `width`;
- `height`.

Abaixo da dobra, quando adequado:

```html
loading="lazy"
decoding="async"
```

Imagem principal que impacta LCP não deve receber lazy loading.

## 29.4 Assets P0

- logo horizontal;
- símbolo isolado;
- favicon;
- composição hero;
- foto do fundador;
- screenshots dos cases aprovados;
- mockups desktop/mobile;
- ícones premium;
- OG principal e OG das páginas prioritárias.

## 29.5 Fontes disponíveis e placeholders

Logos PNG aprovados já disponíveis:

- `assets/logo/logo-solo.png`;
- `assets/logo/logo-vertical.png`;
- `assets/logo/loro-horizontal.png`.

O nome `loro-horizontal.png` aparenta conter erro de digitação e poderá ser padronizado durante a futura construção, com atualização de todas as referências.

Enquanto foto, screenshots, mockups e imagens OG oficiais não estiverem disponíveis, placeholders podem ser usados somente no desenvolvimento e na revisão de layout. Devem estar claramente identificados, não podem simular cliente, pessoa, depoimento ou resultado real e não podem permanecer na publicação final.

---

# 30. Animações

## 30.1 Implementação

- CSS primeiro;
- `IntersectionObserver` para reveal on scroll;
- SVG/CSS para linhas e gráficos;
- sem dependência pesada.

## 30.2 Permitido

- hover elevado;
- glow sutil;
- borda iluminada;
- stagger de cards;
- desenho de linha/gráfico;
- parallax leve;
- movimento discreto do logo;
- fluxo animado entre nodes.

## 30.3 Proibido/evitar

- efeitos permanentes em excesso;
- partículas pesadas;
- movimento que prejudique CTA;
- autoplay de vídeo pesado;
- animação de propriedades que causem layout intenso quando `transform`/`opacity` resolverem.

## 30.4 Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  /* remover ou reduzir animações não essenciais */
}
```

O conteúdo deve permanecer completo sem animação.

---

# 31. Responsividade

## 31.1 Estratégia

Mobile-first.

Não é obrigatório usar breakpoints rígidos iguais em todos os componentes; cada layout deve quebrar quando o conteúdo exigir.

## 31.2 Tamanhos mínimos de validação

- 320 px;
- 360/375 px;
- 390/412 px;
- tablet;
- notebook;
- desktop amplo.

## 31.3 Regras

- sem overflow horizontal não intencional;
- tipografia fluida com `clamp()`;
- grids de 4 colunas viram 2 e depois 1 quando necessário;
- cards empilháveis;
- dashboards podem perder detalhes decorativos no mobile;
- conteúdo essencial não pode ser removido no mobile;
- tabelas devem usar wrapper rolável ou layout adaptado;
- CTAs devem permanecer visíveis e tocáveis;
- formulários ocupam largura confortável;
- imagens e mockups nunca devem ultrapassar viewport.

---

# 32. Acessibilidade

## 32.1 Meta

Buscar WCAG 2.2 AA nas páginas e componentes principais.

## 32.2 Requisitos

- contraste adequado;
- foco visível;
- navegação por teclado;
- skip link para `<main>`;
- `alt` em imagens informativas;
- imagens decorativas com `alt=""`;
- labels reais em formulário;
- mensagens de erro associadas;
- accordions com ARIA correto;
- menu mobile com `aria-expanded`;
- `aria-current` para página atual;
- não usar apenas cor para estado;
- `aria-live` para feedback de formulário quando necessário;
- movimento reduzido respeitado.

## 32.3 Headings

- um H1 por página;
- H2 para seções principais;
- H3 apenas como subseção de H2;
- não escolher heading pelo tamanho visual.

---

# 33. Performance

## 33.1 Metas

- LCP preferencialmente ≤ 2,5 s;
- CLS ≤ 0,1;
- INP ≤ 200 ms quando possível.

## 33.2 Regras

- sem framework pesado;
- sem biblioteca de gráfico para decoração;
- SVG para ícones;
- imagens comprimidas;
- lazy loading abaixo da dobra;
- scripts `type="module"`;
- sem JS bloqueante desnecessário;
- manter CSS modular e enxuto;
- limitar scripts de terceiros;
- animações com `transform`/`opacity` sempre que possível;
- reservar dimensão de mídia para evitar CLS.

## 33.3 Hero

A composição do hero deve ser otimizada porque pode afetar LCP.

Não utilizar vídeo de fundo pesado na V1.

---

# 34. Segurança

## 34.1 Segredos

Proibido armazenar no frontend ou repositório:

- senhas;
- tokens privados;
- chaves secretas;
- credenciais de servidor.

IDs públicos de serviços de analytics não são tratados como segredo, mas devem estar organizados e documentados.

## 34.2 Formspree

Utilizar somente endpoint público previsto para submissão.

Validação server-side é responsabilidade do provedor quando aplicável.

## 34.3 Upload

Não existe upload de arquivo na V1.

## 34.4 Dados pessoais

Solicitar somente dados necessários ao contato comercial.

Não registrar payload de formulário no console.

---

# 35. JavaScript — módulos

## 35.1 `config.js`

Responsável por dados públicos mutáveis de interface:

```js
export const CONTACT = {
  whatsappNumber: "5551999429127",
  email: "[EMAIL_COMERCIAL_PENDENTE]"
};

export const SOCIAL = {
  instagram: "https://www.instagram.com/inflowia/",
  linkedin: null
};
```

Não guardar conteúdo SEO principal apenas aqui.

## 35.2 `main.js`

Inicialização geral:

- navegação;
- accordion;
- animações;
- formulários;
- tracking;
- consentimento.

Cada módulo deve falhar de forma isolada sempre que possível.

## 35.3 `navigation.js`

- menu mobile;
- estado ARIA;
- fechamento por Escape;
- fechamento ao clicar em link.

## 35.4 `accordion.js`

- alternar `aria-expanded`;
- mostrar/esconder painel;
- sem remover conteúdo do DOM.

## 35.5 `animations.js`

- detectar reduced motion;
- criar `IntersectionObserver`;
- adicionar classes de entrada;
- não reimplementar comportamento via timers globais.

## 35.6 `forms.js`

- validação complementar;
- submissão assíncrona ao Formspree;
- estados;
- hidden fields;
- integração com tracking após sucesso.

## 35.7 `tracking.js`

- leitura de `data-track-*`;
- função central `trackEvent()`;
- captura UTMs;
- não impedir navegação se analytics falhar.

## 35.8 `consent.js`

- ler preferência;
- exibir banner quando necessário;
- atualizar preferência;
- comunicar consentimento às tags;
- permitir reabrir preferências.

---

# 36. CSS — responsabilidades

## 36.1 `reset.css`

- box sizing;
- normalizações mínimas;
- mídia responsiva;
- herança de fontes;
- remoção de margens inconsistentes somente quando intencional.

## 36.2 `base.css`

- body;
- headings;
- links;
- listas;
- tipografia base;
- backgrounds globais.

## 36.3 `layout.css`

- `.container`;
- seções;
- grids;
- stacks;
- layouts de página.

## 36.4 `components.css`

- header;
- footer;
- botões;
- badges;
- cards;
- mockups;
- formulários;
- accordion;
- consent banner.

## 36.5 `animations.css`

- keyframes;
- classes reveal;
- reduced motion.

## 36.6 `utilities.css`

Somente utilitários pequenos e realmente reutilizados.

Evitar recriar um framework utilitário próprio.

## 36.7 CSS de página

Usar somente para composições que não pertencem a componente global.

---

# 37. Header/footer duplicados em páginas estáticas

A V1 não terá templating ou include client-side para header/footer.

O markup será repetido nos arquivos HTML.

## 37.1 Regra de manutenção

Ao alterar navegação global:

1. atualizar todas as páginas;
2. testar todas as URLs;
3. verificar `aria-current`;
4. verificar versão mobile.

Se o número de páginas crescer a ponto de isso se tornar fonte frequente de erro, reavaliar geração estática em decisão técnica futura.

---

# 38. Conteúdo e prova social

## 38.1 Permitido

- cases reais;
- screenshots autorizados;
- logos autorizados;
- depoimentos reais;
- resultados medidos;
- experiência real do fundador.

## 38.2 Proibido

- depoimentos inventados;
- métricas fictícias apresentadas como reais;
- logos sem autorização quando houver risco de uso indevido;
- “500+ clientes” ou equivalente sem evidência;
- resultado garantido de anúncios ou SEO.

## 38.3 Dashboards ilustrativos

Devem parecer visualização conceitual, não captura de resultado de cliente.

## 38.4 Redação e aprovação editorial

A futura implementação pode redigir a copy final das páginas e respostas de FAQ a partir das mensagens, regras e limites deste FSD. Todo texto deverá passar por revisão editorial antes da publicação.

Não inventar promessa, especialização, preço, métrica, depoimento, autorização ou cláusula jurídica. Conteúdo provisório e placeholders não podem permanecer na versão publicada.

---

# 39. Conteúdo comercial e preço

## 39.1 Público na V1

Pode aparecer:

- Site Essencial — a partir de R$ 990;
- Site Empresarial — a partir de R$ 1.500.

## 39.2 Condicional/editorial para páginas P1

Pode aparecer em páginas P1 somente após nova aprovação editorial explícita:

- Landing Page Essencial — R$ 600–700;
- Landing Page de Conversão — R$ 900–1.200;
- gestão de tráfego — referência atual de R$ 750/mês.

## 39.3 Não apresentar como preço público na P0

- implantação de Captação Digital — referência interna de R$ 1.500–1.800;
- gestão de tráfego/captação — referência interna de R$ 750/mês;
- sistemas sob medida;
- automações complexas;
- diagnóstico técnico;
- suporte de software;
- projetos de captação multicanal.

## 39.4 Regra

Faixas são referências atuais e não devem virar promessa rígida de escopo.

---

# 40. Metadados de configuração

## 40.1 Definidos

```text
DOMINIO_OFICIAL=https://www.inflowia.com.br
WHATSAPP_E164=5551999429127
INSTAGRAM_URL=https://www.instagram.com/inflowia/
```

## 40.2 Pendentes antes da produção

```text
[EMAIL_COMERCIAL_PENDENTE]
[FORMSPREE_ENDPOINT]
[GTM_CONTAINER_ID]
[GA4_CONFIGURACAO]
[LINKEDIN_URL_OU_NULL]
[SITE_PESSOAL_URL]
```

Também pendentes:

- autorização de cada case;
- screenshots finais;
- logos autorizados;
- foto final do fundador;
- Política de Privacidade final;
- texto final de consentimento;
- OG images finais.

Nenhuma dessas pendências exige mudar a arquitetura.

---

# 41. Manifest e favicons

## 41.1 `site.webmanifest`

Usado apenas para identidade básica do site.

Não transforma a V1 em PWA.

Campos mínimos quando assets estiverem prontos:

- nome;
- short_name;
- icons;
- theme_color;
- background_color;
- display padrão compatível com site.

## 41.2 Favicon

Gerar a partir do símbolo isolado da InFlowIA.

---

# 42. `robots.txt`

Arquivo P0.

O sitemap deve apontar para o domínio oficial definido.

Produção:

```text
User-agent: *
Allow: /
Sitemap: https://www.inflowia.com.br/sitemap.xml
```

---

# 43. `sitemap.xml`

P0 deve incluir somente páginas publicadas.

Não incluir:

- páginas futuras vazias;
- páginas bloqueadas;
- URLs temporárias;
- cases não publicados.

Atualização manual faz parte do checklist de publicação de nova rota.

---

# 44. README do repositório

Conteúdo mínimo:

1. objetivo do projeto;
2. stack;
3. estrutura de arquivos;
4. como rodar localmente;
5. como publicar;
6. domínio;
7. branch principal;
8. como adicionar nova página;
9. como adicionar case;
10. checklist para atualizar sitemap;
11. localização de tokens e assets;
12. orientação para não adicionar segredos.

---

# 45. Ambiente local

Usar servidor HTTP local.

Exemplos permitidos:

- VS Code Live Server;
- servidor local equivalente.

Não validar a aplicação final apenas abrindo `file://`.

---

# 46. Git e publicação

## 46.1 Branch

`main` = versão publicável.

Branches secundárias podem ser usadas para alterações relevantes.

## 46.2 Fluxo

```text
desenvolvimento local
↓
teste
↓
commit
↓
push
↓
merge/main
↓
GitHub Pages
```

## 46.3 Deploy

GitHub Pages inicialmente em `Deploy from a branch`.

Não criar build pipeline na V1.

## 46.4 Recuperação

O histórico Git é o mecanismo primário de recuperação do código do site.

Assets fonte relevantes devem estar armazenados de forma organizada fora do fluxo destrutivo de edição, e a versão publicada pode ser recuperada a partir de commits anteriores.

---

# 47. Browser support

Validar pelo menos:

- Chrome moderno;
- Edge moderno;
- Firefox moderno;
- Safari/iOS quando disponível.

Não garantir suporte a navegadores obsoletos.

Usar progressive enhancement quando recurso visual moderno não for universal.

---

# 48. Matriz de eventos por página

| Página | `service_view` | `whatsapp_click` | `form_start` | `form_submit` | `case_view` | `cta_click` |
|---|---:|---:|---:|---:|---:|---:|
| Home | — | Sim | Sim, se houver form | Sim | — | Sim |
| Crescimento Digital | Sim | Sim | se houver form | se houver form | — | Sim |
| Site Empresarial | Sim | Sim | Sim | Sim | — | Sim |
| Captação Digital | Sim | Sim | Sim | Sim | — | Sim |
| Sistemas & Automação | Sim | Sim | se houver form | se houver form | — | Sim |
| Automações & Integrações | Sim | Sim | se houver form | se houver form | — | Sim |
| Sistemas Sob Medida | Sim | Sim | Sim | Sim | — | Sim |
| Cases | — | Sim | — | — | — | Sim |
| Case individual | — | Sim | — | — | Sim | Sim |
| Sobre | — | Sim | — | — | — | Sim |
| Contato | — | Sim | Sim | Sim | — | Sim |

Eventos condicionais só são disparados quando o componente correspondente existe na página.

---

# 49. Traceabilidade dos requisitos funcionais

| RF | Implementação no FSD |
|---|---|
| RF-001 Navegação principal | Seções 8.1, 9 |
| RF-002 Menu responsivo | 8.1, 31, 35.3 |
| RF-003 CTA WhatsApp | 17 |
| RF-004 Mensagem contextual | 17.2 |
| RF-005 Formulário | 16 |
| RF-006 Validação | 16.5 |
| RF-007 Feedback | 16.4 |
| RF-008 Cases | 20 |
| RF-009 Case individual | 21 |
| RF-010 Páginas de serviço | 11–15, 26; `/automacoes/` promovida a P0 para cobrir os quatro produtos centrais |
| RF-011 Landing pages de nicho | 27 |
| RF-012 FAQ | 8.15 |
| RF-013 Links externos | 8.2, 22, 23 |
| RF-014 Analytics | 18 |
| RF-015 Eventos | 18, 48 |
| RF-016 SEO técnico | 28 |
| RF-017 Open Graph | 28.4–28.5 |
| RF-018 Sitemap | 28.7, 43 |
| RF-019 Robots | 28.8, 42 |
| RF-020 404 | 25 |
| RF-021 Conteúdo escalável | 5, 20, 21, 26, 27 |

---

# 50. Critérios de aceitação globais

## 50.1 Navegação

- todas as páginas P0 acessíveis;
- nenhum link interno P0 gera 404;
- páginas P1 não publicadas não recebem links quebrados;
- menu mobile funcional;
- foco visível;
- link para Home disponível no logo.

## 50.2 Conversão

- WhatsApp abre corretamente em desktop e mobile;
- mensagem contextual é preenchida;
- formulário envia via Formspree;
- validação funciona;
- sucesso e erro são informados;
- `form_submit` só dispara após sucesso;
- origem/UTM é enviada quando disponível.

## 50.3 Home

- H1 aprovado visível acima da dobra;
- os dois caminhos são reconhecíveis;
- quatro soluções centrais presentes;
- CTA de WhatsApp acima da dobra;
- cases reais/autorizados;
- fundador visível;
- nenhum KPI fictício aparece como real.

## 50.4 Sites

- Site Essencial e Site Empresarial diferenciados;
- “a partir de” usado nos preços;
- escopos não são apresentados como ilimitados;
- formulário pré-seleciona interesse de site.

## 50.5 Captação

- fluxo anúncio → landing page → contato visível;
- verba de mídia separada explicitada;
- contrato inicial de 3 meses explicitado;
- não há garantia de vendas/leads;
- formulário usa interesse `captacao`.

## 50.6 Sistemas

- comunicação parte do problema empresarial;
- não enfatiza stack;
- triagem gratuita e diagnóstico detalhado são diferenciados;
- não há preço fixo público de sistema;
- suporte/evolução explicado sem “alterações ilimitadas”.

## 50.7 Cases

- cada material publicado possui autorização adequada;
- nenhuma métrica sem evidência;
- case individual possui URL própria quando a página individual estiver publicada e houver conteúdo suficiente;
- imagens são otimizadas.

## 50.8 SEO

Toda página indexável P0 possui:

- title;
- description;
- H1;
- canonical;
- OG;
- conteúdo relevante;
- links internos;
- alt text quando aplicável.

O site possui:

- sitemap;
- robots;
- Search Console configurado após publicação.

## 50.9 Responsividade

- sem overflow horizontal;
- menu funcional em 320 px;
- CTA tocável;
- formulário utilizável;
- dashboards simplificados sem perda de mensagem;
- imagens não ultrapassam viewport.

## 50.10 Acessibilidade

- navegação por teclado;
- skip link;
- foco visível;
- contraste adequado;
- labels;
- ARIA correto em menu/accordion;
- reduced motion;
- sem uso exclusivo de cor para significado.

## 50.11 Performance

- imagens otimizadas;
- sem bibliotecas desnecessárias;
- lazy loading adequado;
- sem vídeo pesado automático;
- auditoria realizada no domínio publicado;
- metas de Core Web Vitals avaliadas.

## 50.12 Privacidade

- Política de Privacidade publicada;
- preferências de consentimento funcionam quando tracking estiver ativo;
- analytics/marketing respeitam estado definido;
- formulário não coleta dados além dos necessários.

---

# 51. Testes manuais de lançamento

## 51.1 Header

- [ ] Logo abre Home
- [ ] Todos os links desktop funcionam
- [ ] CTA WhatsApp funciona
- [ ] Menu mobile abre
- [ ] Menu mobile fecha
- [ ] Escape fecha menu
- [ ] `aria-expanded` altera corretamente
- [ ] `aria-current` correto

## 51.2 Formulários

- [ ] Campo obrigatório bloqueia envio vazio
- [ ] Telefone aceita formato esperado
- [ ] Textarea respeita limites
- [ ] Estado sending funciona
- [ ] Duplo envio é bloqueado
- [ ] Sucesso é exibido
- [ ] Erro é exibido
- [ ] Evento `form_start` não duplica
- [ ] Evento `form_submit` só dispara após sucesso
- [ ] UTM é enviada quando existe

## 51.3 WhatsApp

- [ ] Número correto
- [ ] Mensagem de Home
- [ ] Mensagem de Sites
- [ ] Mensagem de Captação
- [ ] Mensagem de Sistemas & Automação
- [ ] Mensagem de Automações & Integrações
- [ ] Mensagem de Sistemas Sob Medida
- [ ] Mensagem de case
- [ ] Desktop
- [ ] Mobile

## 51.4 SEO

- [ ] Titles únicos
- [ ] Descriptions únicas
- [ ] Canonicals corretos
- [ ] H1 único
- [ ] OG images acessíveis
- [ ] Sitemap sem URLs futuras
- [ ] Robots aponta sitemap correto
- [ ] JSON-LD válido nas páginas implementadas

## 51.5 Responsividade

- [ ] 320 px
- [ ] 375 px
- [ ] 412 px
- [ ] Tablet
- [ ] Notebook
- [ ] Desktop amplo
- [ ] Sem overflow horizontal

## 51.6 Acessibilidade

- [ ] Tab navega em ordem lógica
- [ ] Foco visível
- [ ] Skip link funciona
- [ ] Menu operável por teclado
- [ ] FAQ operável por teclado
- [ ] Feedback de formulário anunciado
- [ ] Reduced motion testado

## 51.7 Cases

- [ ] Autorização confirmada
- [ ] Logo autorizado
- [ ] Screenshot autorizado
- [ ] Métrica autorizada
- [ ] Alt text correto
- [ ] Nenhum dado pessoal visível em screenshot

## 51.8 Analytics

- [ ] GTM carrega conforme consentimento
- [ ] GA4 recebe eventos autorizados
- [ ] `whatsapp_click`
- [ ] `form_start`
- [ ] `form_submit`
- [ ] `service_view`
- [ ] `case_view`
- [ ] `cta_click`
- [ ] Sem duplicidade perceptível

---

# 52. Definition of Done da V1

A V1 será considerada pronta quando:

1. todas as rotas P0 estiverem publicadas;
2. nenhuma rota P0 possuir conteúdo provisório visível;
3. textos comerciais estiverem revisados;
4. cases publicados estiverem autorizados;
5. WhatsApp estiver funcional;
6. formulário estiver funcional;
7. analytics estiver configurado;
8. consentimento estiver configurado conforme tracking efetivamente utilizado;
9. SEO técnico estiver completo;
10. `sitemap.xml` e `robots.txt` estiverem corretos;
11. OG previews estiverem corretos;
12. Política de Privacidade estiver publicada;
13. responsividade estiver validada;
14. navegação por teclado estiver validada;
15. performance tiver sido auditada em produção;
16. 404 personalizado estiver funcionando;
17. HTTPS estiver habilitado;
18. domínio oficial estiver configurado;
19. repositório possuir README;
20. histórico Git permitir recuperação de versão anterior;
21. não houver segredo no repositório;
22. nenhum número fictício for apresentado como resultado real;
23. nenhuma página P1 não publicada estiver sendo promovida por link quebrado;
24. o site estiver apto a receber tráfego de outbound, indicações, SEO e campanhas sem reconstrução da arquitetura.

---

# 53. Ordem recomendada de codificação

## Etapa 1 — Fundação

1. estrutura de diretórios;
2. `tokens.css`;
3. reset/base/layout;
4. tipografia;
5. container/grid;
6. ícones/assets-base;
7. header/footer;
8. buttons;
9. cards;
10. accessibility base.

## Etapa 2 — Home

1. hero;
2. dois caminhos;
3. problemas;
4. soluções;
5. diferenciais;
6. cases;
7. processo;
8. público;
9. fundador;
10. FAQ;
11. CTA final.

A Home deve servir como referência visual para as demais páginas.

## Etapa 3 — Conversão e integrações

1. `config.js`;
2. WhatsApp contextual;
3. formulário;
4. Formspree;
5. tracking;
6. consentimento.

## Etapa 4 — Páginas P0 de serviço

1. Crescimento Digital;
2. Criação de Sites;
3. Captação Digital;
4. Sistemas & Automação;
5. Automações & Integrações;
6. Sistemas Sob Medida.

## Etapa 5 — Institucional/cases

1. Cases;
2. Sobre;
3. Contato;
4. Política de Privacidade;
5. 404.

## Etapa 6 — SEO e publicação

1. titles/descriptions;
2. canonicals;
3. OG;
4. JSON-LD;
5. sitemap;
6. robots;
7. Search Console;
8. GitHub Pages;
9. domínio;
10. HTTPS;
11. auditoria final.

## Etapa 7 — P1

1. Landing Pages;
2. Tráfego Pago;
3. SEO;
4. cases individuais autorizados e com conteúdo suficiente;
5. Clínicas Médicas;
6. Psicólogos;
7. Gráficas.

---

# 54. Restrições para a implementação

Durante a codificação, não introduzir sem nova decisão:

- framework frontend;
- backend;
- banco;
- CMS;
- blog;
- biblioteca pesada de animação;
- biblioteca de gráficos apenas para decoração;
- formulário proprietário server-side;
- autenticação;
- painel administrativo;
- chatbot;
- precificador automático;
- upload;
- theme switcher;
- depoimentos fictícios;
- métricas fictícias;
- features não previstas.

Se uma necessidade nova surgir, deve ser registrada antes de entrar no código.

---

# 55. Resumo final da solução

A V1 da InFlowIA será um site institucional e comercial estático, multipágina, desenvolvido em HTML5, CSS3 e JavaScript Vanilla e hospedado no GitHub Pages.

A experiência será organizada em dois resultados empresariais:

- **crescer**;
- **operar melhor**.

E em quatro soluções centrais:

- **Site Empresarial**;
- **Captação Digital**;
- **Automações & Integrações**;
- **Sistemas Sob Medida**.

O site utilizará uma identidade visual tecnológica e premium, porém acessível, com dashboards conceituais, fluxos, mockups reais e ícones próprios. A conversão será centrada em WhatsApp e formulário via Formspree. O site terá GTM/GA4, consentimento, SEO técnico, cases reais, fundador visível, acessibilidade, responsividade e performance como requisitos de lançamento.

Nenhuma funcionalidade de aplicação web será criada sem necessidade real. A arquitetura deve permanecer simples, rastreável e adequada ao estágio atual da InFlowIA.
