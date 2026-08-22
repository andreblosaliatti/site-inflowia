# Contexto do projeto InFlowIA

## Idioma

Responder sempre em português do Brasil.

## Fontes de verdade e precedência

1. `docs/PRD_InFlowIA_Site_v2.md` define o posicionamento e os objetivos vigentes do produto.
2. `docs/FSD_v2.md` define escopo, comportamento, hierarquia, conteúdo e regras funcionais vigentes.
3. `docs/FSD.md` permanece como histórico e fonte para regras não alteradas pela V2.
4. `docs/DESIGN.md` define as decisões visuais e `docs/DECISOES_TECNICAS.md` preserva as decisões técnicas.
5. `docs/inflowia-design-system-premium.html` é somente referência de aparência e composição; não deve ser publicado nem copiado literalmente.
6. `docs/INSUMOS.md` inventaria arquivos e pendências.
7. `docs/PLANO.md`, `docs/STATUS.md` e `docs/ERROS.md` orientam a execução incremental.

Não criar funcionalidades, promessas, preços, métricas, depoimentos ou integrações fora do FSD. Se surgir necessidade nova, registrá-la antes de alterar o código.

## Stack, arquitetura e restrições

- Site institucional e comercial estático, multipágina e mobile-first.
- HTML5 semântico, CSS3 nativo e JavaScript Vanilla moderno com ES Modules.
- CSS Custom Properties, Grid, Flexbox, `clamp()`, media queries e animações leves.
- Sem framework frontend ou CSS, backend próprio, banco de dados, CMS, SPA, roteamento client-side ou build obrigatório.
- Não introduzir React, Vue, Angular, Next.js, Tailwind, Bootstrap, jQuery, GSAP, Three.js ou equivalentes sem nova decisão formal.
- Conteúdo, links e navegação essenciais devem existir no HTML e continuar úteis sem JavaScript.
- URLs públicas usam diretórios com `index.html`, sem `.html` na URL, exceto `404.html`.
- Header e footer são repetidos em cada página; não usar includes client-side na V1.
- Não criar e-commerce, checkout, área logada, CRM, chatbot, upload, autenticação, dashboard real ou seletor de tema.

## Ambientes

- Desenvolvimento: servidor HTTP local apontando para a raiz. Não validar somente por `file://`.
- Teste: navegadores modernos, larguras a partir de 320 px, teclado, estados ARIA e `prefers-reduced-motion`; auditorias finais no domínio publicado.
- Produção: GitHub Pages a partir de `main`, domínio oficial `https://www.inflowia.com.br` quando configurado e HTTPS obrigatório.
- A URL temporária do GitHub Pages não é homologação oficial e não orienta caminhos finais.
- Não criar `CNAME` antes de configurar o domínio personalizado.

## Estrutura de pastas

- `index.html`: Home V2; permanece não indexável até a fase de publicação.
- `assets/css/`: tokens, reset, base, layout, componentes, animações, utilitários e estilos de página.
- `assets/js/`: configuração pública e módulos de navegação, accordion, animações, formulários, tracking e consentimento.
- `assets/logo/`: logos PNG aprovados.
- `assets/images/`: imagens de marca, hero, fundador, cases, serviços e Open Graph.
- `assets/icons/`: ícones de interface e serviços.
- Diretórios de rota na raiz: páginas P0 e P1 do FSD, preenchidas apenas na fase correspondente.
- `docs/`: documentação e apoio; nunca tratar como pasta de assets de execução.

## Comandos principais

Não há gerenciador de dependências, instalação, migração ou build obrigatório.

- Rodar: iniciar um servidor HTTP local na raiz, como Live Server ou `python3 -m http.server 8000` quando Python estiver disponível.
- Validar JavaScript: `node --check assets/js/*.js` quando Node.js estiver disponível; Node não é dependência do projeto.
- Testar: seguir `docs/FSD.md` e o checklist da fase em `docs/PLANO.md`.
- Publicar: fluxo Git para `main` e GitHub Pages, somente na fase de publicação e após resolver os insumos obrigatórios.

## Configuração do ambiente

- Dados públicos mutáveis ficam em `assets/js/config.js`.
- Manter placeholders explícitos para dados pendentes; nunca simular configuração concluída.
- Nunca colocar senhas, tokens privados, chaves secretas ou credenciais no frontend, Git ou assets.
- IDs públicos de analytics podem ficar na configuração quando aprovados e documentados.

## Segurança

- Validar entradas no HTML e no JavaScript; a validação server-side do formulário cabe ao Formspree.
- Nunca interpolar entrada do usuário em `innerHTML`; preferir `textContent`, atributos controlados e criação segura de elementos contra XSS.
- Construir URLs de WhatsApp com `encodeURIComponent()` e validar URLs externas.
- Solicitar apenas os dados pessoais definidos no FSD e nunca registrar payloads de formulário em console ou logs públicos.
- Não guardar segredos no repositório. Endpoint público do Formspree e IDs públicos não são credenciais secretas.
- A V1 não tem autenticação, sessão, banco, upload, rotas privadas ou controle de acesso; não adicionar mecanismos fictícios.
- CSRF, rate limiting e validação server-side devem usar as proteções do provedor externo; proteção client-side isolada não é suficiente.
- Carregar analytics e marketing somente conforme consentimento; preferências locais não podem conter dados pessoais.
- Exibir erros seguros, sem detalhes internos, credenciais ou payloads.
- Não expor dados pessoais em screenshots ou cases; publicar somente nomes, logos, métricas e depoimentos autorizados.
- `robots.txt` orienta indexação e nunca é mecanismo de segurança.
- Revisar terceiros, links e proteções disponíveis no GitHub Pages antes do lançamento.

## Interface e qualidade

- Seguir `docs/DESIGN.md` em telas, componentes, cores, tipografia, espaçamentos e referências visuais.
- Buscar WCAG 2.2 AA: HTML semântico, skip link, foco visível, teclado, labels, ARIA e contraste.
- Respeitar `prefers-reduced-motion`; conteúdo e conversão não dependem de animação.
- Priorizar performance: imagens dimensionadas e otimizadas, lazy loading abaixo da dobra, JS não bloqueante e sem bibliotecas pesadas.
- Código claro, funções pequenas, nomes descritivos, comentários úteis em português do Brasil quando ajudarem e sem duplicação.
- Não publicar placeholders, conteúdo provisório, cases não autorizados ou métricas ilustrativas ambíguas.

## Protocolo dos arquivos vivos

Antes de iniciar qualquer trabalho:
1. Ler `docs/PRD_InFlowIA_Site_v2.md` e `docs/FSD_v2.md`.
2. Consultar `docs/FSD.md` para regras históricas não substituídas.
3. Ler `docs/DESIGN.md` e `docs/DECISOES_TECNICAS.md`.
4. Ler `docs/INSUMOS.md`.
5. Ler `docs/PLANO.md`.
6. Ler `docs/STATUS.md`.
7. Ler `docs/ERROS.md`.

Use sempre caminhos relativos à raiz do projeto.
Não transformar estes caminhos em links absolutos.
Não usar links `file:///`.
Não registrar caminhos locais da máquina atual dentro do `AGENTS.md`.

Ao terminar qualquer trabalho:
1. Atualizar `docs/STATUS.md`.
2. Registrar erros e soluções em `docs/ERROS.md`, se houver.
3. Informar ao usuário o que foi feito.
4. Informar como testar ou validar a entrega.
