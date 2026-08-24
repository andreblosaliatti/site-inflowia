# FSD — Site InFlowIA V2

## 1. Controle e precedência

- Versão: 2.0
- Data: 22 de agosto de 2026
- Estado: especificação funcional vigente para o reposicionamento
- Entrada de produto: `PRD_InFlowIA_Site_v2.md`
- Decisões visuais: `DESIGN.md`
- Decisões técnicas preservadas: `DECISOES_TECNICAS.md`

Este documento complementa e atualiza o `FSD.md`. Quando houver conflito de posicionamento, hierarquia editorial, nomenclatura, arquitetura ou conversão, a V2 prevalece. Regras de segurança, acessibilidade, stack e publicação não alteradas continuam válidas.

## 2. Resumo funcional

O site é institucional, comercial, estático, multipágina e mobile-first. A Home apresenta a InFlowIA como empresa de desenvolvimento de soluções digitais. Crescimento Digital é uma capacidade complementar, apresentada após o núcleo tecnológico.

## 3. Stack imutável

- HTML5 semântico;
- CSS3 nativo com Custom Properties, Grid, Flexbox, `clamp()` e media queries;
- JavaScript Vanilla moderno com ES Modules;
- GitHub Pages;
- Formspree na fase de formulários;
- GTM e GA4 somente após consentimento;
- sem framework, backend próprio, banco, CMS ou build obrigatório.

## 4. Regras globais

1. Conteúdo e navegação essenciais devem funcionar sem JavaScript.
2. URLs públicas usam diretórios com `index.html`, exceto `404.html`.
3. Páginas não implementadas não recebem links públicos que resultem em erro.
4. Rotas antigas não são apagadas sem plano de compatibilidade.
5. Header e footer permanecem repetidos nas páginas da V1.
6. Não publicar placeholders, métricas, depoimentos ou funcionalidades como fatos.
7. Materiais editoriais pendentes devem ser identificados em ambiente de desenvolvimento e removidos ou resolvidos antes da publicação.

## 5. Taxonomia de oferta

### 5.1 Núcleo tecnológico

#### Sistemas Sob Medida

Inclui sistemas internos, portais, ferramentas operacionais e software alinhado a processos específicos. Não implica escopo, prazo ou integração padrão.

#### Aplicativos & Plataformas

Inclui produtos digitais, aplicativos e plataformas web ou móveis conforme diagnóstico. A tecnologia final é decisão de projeto, não promessa comercial automática.

#### Sites & Experiências Web

Inclui sites institucionais, landing pages, portais e experiências web responsivas, com desempenho, acessibilidade e SEO técnico compatíveis com o escopo.

#### Automações & Integrações

Inclui conexão entre ferramentas, APIs e automação de fluxos. Toda integração depende de análise de viabilidade, acesso e limites do serviço terceiro.

### 5.2 Crescimento Digital

Inclui tráfego pago, SEO, presença local, captação, CRO e criativos quando aderentes ao projeto. Social media não é pilar independente na V2.

## 6. Header e navegação

Ordem obrigatória:

1. Início;
2. Soluções, com submenu das quatro frentes técnicas;
3. Projetos;
4. Crescimento Digital;
5. Sobre;
6. Contato;
7. CTA “Falar sobre um projeto”.

### 6.1 Comportamento do submenu

- usa controle nativo ou botão acessível;
- estado aberto é perceptível;
- itens são alcançáveis por teclado;
- não depende de hover;
- em telas pequenas integra o menu móvel;
- fecha ao navegar ou quando o menu móvel é fechado.

Na fase em que páginas internas ainda não existem, os itens apontam para seções identificadas da Home. Na fase de páginas, passam a apontar para as rotas canônicas.

## 7. Home

### 7.1 Hero

#### Conteúdo

- eyebrow: “Desenvolvimento de Software • Sistemas • Apps • Web”;
- H1: “Tecnologia para transformar ideias e processos em soluções digitais.”;
- apoio: “Desenvolvemos sistemas, aplicativos, sites e automações para empresas que precisam digitalizar operações, criar novos produtos ou evoluir sua presença digital.”;
- CTA primário: “Falar sobre um projeto”;
- CTA secundário: “Conhecer nossos projetos”.

#### Visual

- interface conceitual de um produto digital;
- representação App → API → Sistema;
- sinais de integração e automação;
- sem métricas numéricas fictícias;
- sem gráfico de aquisição como elemento dominante;
- texto e CTA permanecem visíveis sem animação.

### 7.2 Dores

Primeira seção após o hero. Deve apresentar cinco situações:

1. processos manuais;
2. retrabalho frequente;
3. sistemas inadequados;
4. ideia sem produto;
5. presença digital ultrapassada.

Cards são informativos e não precisam apontar para rotas ainda inexistentes.

### 7.3 Soluções centrais

Quatro cards, nesta ordem:

1. Sistemas Sob Medida;
2. Aplicativos & Plataformas;
3. Sites & Experiências Web;
4. Automações & Integrações.

Cada card contém categoria, título, benefício, descrição e CTA funcional. A oferta de crescimento não participa desse grid.

### 7.4 Da planilha ao sistema

Bloco de transformação com comparação conceitual:

- antes: planilhas e mensagens dispersas, atualizações manuais, pouca visibilidade;
- depois: informação centralizada, fluxos automatizados, base preparada para evoluir.

Não deve prometer eliminação total de erros, tempo ou economia quantificada.

### 7.5 Projetos de tecnologia

Deve aparecer antes de Desenvolvimento Web e Crescimento Digital. Categorias iniciais:

- gestão para gráficas digitais;
- plataforma de serviços e profissionais;
- operações de saúde.

Enquanto os insumos não estiverem aprovados:

- não exibir cliente, logo ou marca;
- não listar módulos como fatos;
- não publicar métricas;
- usar “material em validação” e descrição genérica;
- não criar rota individual rasa.

### 7.6 Desenvolvimento web

Explica sites institucionais, landing pages, portais, responsividade, desempenho, SEO técnico e evolução. Não deve deslocar sistemas e produtos digitais do topo da hierarquia.

### 7.7 Processo

Seis etapas:

1. Diagnóstico;
2. Escopo;
3. Experiência;
4. Desenvolvimento;
5. Validação;
6. Evolução.

“Evolução” e “suporte” dependem de contratação e não significam alterações ilimitadas.

### 7.8 Crescimento Digital

Seção posterior ao processo e visualmente secundária. Pode apresentar tráfego, SEO, Google Perfil da Empresa, captação, CRO e criativos. Deve usar a expressão “capacidade complementar” ou equivalente.

### 7.9 Sobre, FAQ e CTA

- Sobre preserva participação direta do fundador sem inventar currículo;
- FAQ prioriza escopo de desenvolvimento, atendimento, investimento, evolução e oferta complementar;
- CTA final solicita uma conversa sobre projeto digital.

## 8. Páginas de solução alvo

Todas seguem: hero → problema → entregáveis autorizados → processo → prova disponível → FAQ → CTA.

### 8.1 `/sistemas-sob-medida/`

- intenção: desenvolvimento de sistemas sob medida;
- foco: processos, regras específicas, centralização e evolução;
- CTA: Falar sobre um sistema.

### 8.2 `/aplicativos-plataformas/`

- intenção: desenvolvimento de aplicativo ou plataforma;
- foco: descoberta, experiência, produto e evolução;
- CTA: Falar sobre um produto digital.

### 8.3 `/desenvolvimento-web/`

- intenção: desenvolvimento web;
- página agregadora para sites, landing pages, portais e experiências web;
- links para páginas específicas quando implementadas.

### 8.4 `/criacao-de-sites/`

- intenção: criação de site profissional/empresarial;
- preservar preços somente se continuarem aprovados no FSD anterior e forem revalidados antes da publicação.

### 8.5 `/landing-pages/`

- intenção: desenvolvimento de landing pages;
- não prometer conversão garantida.

### 8.6 `/automacoes-integracoes/`

- intenção: automação de processos, integrações e APIs;
- esclarecer dependências de terceiros.

## 9. Projetos

### 9.1 `/projetos/`

Hub com filtros ou agrupamentos progressivos, úteis sem JavaScript:

- Sistemas & Plataformas;
- Web;
- Crescimento Digital.

Tecnologia aparece primeiro. Filtros dinâmicos são melhoria opcional; conteúdo não pode ficar oculto sem alternativa.

### 9.2 Publicação individual

Uma página de projeto exige:

- autorização do nome ou anonimização aprovada;
- problema publicável;
- solução publicável;
- imagens sem dados pessoais;
- resultado qualitativo ou quantitativo verificável;
- CTA relacionado.

## 10. Crescimento Digital

### 10.1 `/crescimento-digital/`

Hub complementar para aquisição e conversão. Deve abrir contextualizando a dependência de uma base digital adequada.

### 10.2 Rotas específicas

- `/trafego-pago/`: mídia paga e mensuração;
- `/captacao-digital/`: jornada de captação;
- `/seo/`: presença orgânica e SEO técnico/editorial.

Google Perfil da Empresa, CRO e criativos podem permanecer como capacidades no hub até haver conteúdo suficiente para páginas próprias.

## 11. Contato e formulário

### 11.1 Rota

`/contato/` é o destino canônico. Enquanto não implementada, CTAs da Home podem usar `#contato`, exceto o CTA final já previsto para a rota existente na arquitetura.

### 11.2 Campos

- nome;
- empresa, quando aplicável;
- e-mail;
- WhatsApp/telefone;
- tipo de projeto;
- mensagem;
- aceite da política de privacidade.

### 11.3 Opções de tipo de projeto

- Sistema sob medida;
- Aplicativo ou plataforma;
- Site ou experiência web;
- Automação ou integração;
- Crescimento digital;
- Outro projeto digital.

### 11.4 Regras

- Formspree conforme configuração pública;
- validação HTML e JavaScript;
- nunca inserir entrada do usuário com `innerHTML`;
- não registrar payload em console;
- estados enviando, sucesso e erro seguros;
- WhatsApp gerado com `encodeURIComponent()` quando ativado.

## 12. SEO técnico e editorial

### 12.1 Metadados da Home

- title: “InFlowIA | Desenvolvimento de software, sistemas, apps e web”;
- description: “Desenvolvimento de sistemas, aplicativos, sites, plataformas, automações e integrações sob medida para empresas.”;
- H1 único conforme seção 7.1.

Durante desenvolvimento, manter `noindex, nofollow`. Canonical, Open Graph, sitemap e remoção do bloqueio entram apenas com domínio e publicação aprovados.

### 12.2 Regras por página

- intenção única e coerente;
- title e description próprios;
- um H1;
- hierarquia H2/H3 correta;
- links internos contextuais;
- canonical final;
- dados estruturados somente quando verdadeiros e aplicáveis;
- sem páginas rasas criadas apenas para ocupar URL.

## 13. Compatibilidade de rotas

Rotas já presentes na estrutura, como `/cases/`, `/automacoes/` e `/sistemas-automacao/`, permanecem no repositório até decisão de publicação. Mapeamento pretendido:

- `/cases/` → `/projetos/`;
- `/automacoes/` → `/automacoes-integracoes/`;
- `/sistemas-automacao/` → páginas técnicas adequadas ou hub de soluções.

Como GitHub Pages não oferece redirecionamento HTTP nativo, a solução poderá usar páginas canônicas de transição ou manutenção das URLs antigas. A decisão final deve ser registrada antes do deploy.

## 14. Acessibilidade

- landmark `header`, `nav`, `main`, seções e `footer`;
- skip link;
- foco visível;
- controles com nome acessível;
- submenu operável por teclado;
- contraste WCAG 2.2 AA como meta;
- imagens decorativas com `alt=""`;
- sem conteúdo essencial dependente de animação;
- suporte a `prefers-reduced-motion`;
- testes a partir de 320 px.

## 15. Desempenho

- sem bibliotecas pesadas;
- SVG/CSS para visuais conceituais quando adequado;
- imagens dimensionadas e otimizadas;
- lazy loading abaixo da dobra;
- JS modular e não bloqueante;
- fontes e terceiros minimizados;
- validação final de Core Web Vitals no domínio publicado.

## 16. Segurança e privacidade

- nenhum segredo no frontend;
- nenhum dado pessoal em cases ou screenshots;
- consentimento antes de analytics/marketing;
- preferências locais sem dados pessoais;
- URLs externas validadas;
- mensagens de erro sem detalhes internos;
- proteções server-side delegadas ao provedor do formulário.

## 17. Estados e dependências editoriais

### Disponível

- logos aprovados;
- design system e componentes base;
- conteúdo estratégico V2 da Home;
- categorias genéricas de projeto.

### Pendente

- autorização de nomes, marcas, imagens, métricas e depoimentos;
- foto oficial do fundador e link pessoal;
- endpoint de formulário;
- números e links finais de contato;
- IDs de analytics e decisão de consentimento;
- domínio e publicação.

## 18. Fases de implementação

1. Estratégia V2 e Home tecnológica;
2. páginas de soluções técnicas;
3. hub e páginas de projetos autorizados;
4. Desenvolvimento Web e páginas específicas;
5. Crescimento Digital e páginas específicas;
6. contato, formulário, WhatsApp, tracking e consentimento;
7. SEO técnico, compatibilidade de rotas, QA e publicação.

## 19. Critérios de aceite da fase atual

- PRD e FSD V2 existem sem sobrescrever os anteriores;
- Home usa o hero obrigatório;
- visual do hero representa produto, sistema, API e automação;
- dores são a primeira seção após o hero;
- quatro soluções técnicas formam o núcleo;
- transformação, projetos e processo precedem Crescimento Digital;
- navegação reflete a nova hierarquia e não contém links quebrados para páginas futuras;
- conteúdo pendente continua explícito e não inventado;
- HTML, CSS e JS existentes permanecem compatíveis com a stack;
- validações automáticas possíveis são executadas e limitações manuais registradas.

## 20. Critérios de aceite para publicação

- todas as rotas P0 implementadas com conteúdo final;
- links internos sem erro;
- materiais e contatos autorizados;
- formulário funcional e política de privacidade coerente;
- consentimento e tracking validados;
- canonical, sitemap, robots e Open Graph corretos;
- compatibilidade das URLs antigas resolvida;
- testes de teclado, responsividade, navegadores e desempenho concluídos;
- nenhum placeholder ou nota de desenvolvimento publicado.

## 21. Ajuste editorial aprovado — 24/08/2026

1. Remover da Home a seção do fundador e qualquer foto, nome ou descrição pessoal associada.
2. Remover da navegação da Home links “Sobre” sem destino funcional.
3. Exibir a PrintGráfik no bloco principal de projetos, junto aos projetos de sistemas e plataformas.
4. Evitar duplicar a PrintGráfik na seção posterior de Desenvolvimento Web.
5. Substituir o placeholder de prova humana por três depoimentos reais: MedicFlow, PrintGráfik e Sistema de Gestão para Gráfica Digital.
6. Manter os depoimentos exatamente com a redação fornecida e sem acrescentar cargos, nomes de pessoas, métricas ou resultados não informados.
