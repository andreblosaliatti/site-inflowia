# DESIGN — Sistema Visual da InFlowIA

**Versão:** 1.0  
**Data:** 21/08/2026  
**Status:** Validado para codificação  
**Referência visual aprovada:** `inflowia-design-system-premium.html`  
**Especificação funcional e técnica superior:** `FSD.md`

---

# 1. Objetivo e autoridade

Este documento extrai e consolida a direção visual aprovada no protótipo HTML da InFlowIA.

Em caso de divergência, aplicar esta ordem:

1. `FSD.md` para escopo, conteúdo, comportamento, acessibilidade e regras de negócio;
2. este `DESIGN.md` para decisões visuais;
3. `inflowia-design-system-premium.html` como referência de aparência e composição, não como código de produção.

O protótipo não deve ser publicado como página do site nem copiado literalmente para produção.

---

# 2. Direção visual

A identidade deve comunicar:

- tecnologia acessível;
- crescimento e eficiência;
- produto digital e confiança;
- linguagem SaaS moderna e software B2B;
- acabamento premium sem parecer inacessível;
- equilíbrio entre áreas tecnológicas escuras e áreas comerciais claras.

Priorizar interfaces reais, cases, dashboards minimalistas, fluxos, mockups e elementos derivados da marca.

Evitar excesso de neon, estética hacker, robôs, cérebros de IA, circuitos genéricos, banco de imagens corporativo genérico, glassmorphism excessivo e animações que prejudiquem leitura ou performance.

---

# 3. Marca e arquivos aprovados

Arquivos PNG existentes e aprovados como fonte da marca:

- `assets/logo/logo-solo.png` — símbolo isolado;
- `assets/logo/logo-vertical.png` — composição vertical;
- `assets/logo/loro-horizontal.png` — composição horizontal.

O nome `loro-horizontal.png` aparenta conter erro de digitação. A futura codificação poderá propor sua padronização, mas nenhuma renomeação faz parte desta etapa documental.

Usar a variante adequada ao fundo e preservar proporção, legibilidade e área de respiro. Não redesenhar o logo a partir do PNG Base64 embutido no protótipo.

---

# 4. Tokens visuais

## 4.1 Cores

| Papel | Valor |
| --- | --- |
| Background principal | `#07131F` |
| Background secundário | `#0A1928` |
| Surface | `#0E2234` |
| Surface secundária | `#122B42` |
| Card escuro | `rgba(17, 43, 66, .74)` |
| Card claro | `#F6F9FC` |
| Texto em fundo escuro | `#F7FBFF` |
| Texto secundário escuro | `#9DB0C3` |
| Texto em fundo claro | `#0E1B27` |
| Texto secundário claro | `#607184` |
| Azul primário | `#176BFF` |
| Azul primário escuro | `#0A58D6` |
| Ciano | `#16D8E8` |
| Ciano claro | `#7AF2F7` |
| Prata | `#AEB8C4` |
| Sucesso | `#22C55E` |
| Alerta | `#F59E0B` |
| Erro | `#EF4444` |
| Informação | `#38BDF8` |
| Borda escura | `rgba(164, 196, 224, .16)` |
| Borda clara | `#DCE6EF` |

Gradiente principal: azul `#176BFF` para ciano `#16D8E8`, em aproximadamente 135 graus.

Gradiente escuro: `#0A1928` → `#0D2A43` → `#0A1928`.

O gradiente principal deve destacar CTAs, indicadores positivos, linhas de fluxo e pontos focais. Evitar aplicação indiscriminada.

## 4.2 Raios, sombras e espaçamento

- raios de referência: 10, 16, 24 e 32 px;
- espaçamentos-base: 4, 8, 12, 16, 24, 32, 48 e 64 px;
- largura máxima de conteúdo: 1180 px;
- sombras devem possuir níveis discreto, médio e glow;
- glow azul/ciano deve ser sutil e funcional, nunca permanente em todos os elementos.

## 4.3 Tipografia

Família: Inter quando disponível, seguida de `ui-sans-serif`, fontes do sistema, Segoe UI, Roboto e Arial.

Não há carregamento obrigatório de fonte externa na V1.

Headlines usam peso alto, entrelinha compacta e tracking negativo moderado. Texto de corpo deve ser direto, comercial, legível e com contraste adequado.

---

# 5. Layout e composição

- abordagem mobile-first;
- container central com largura fluida e limite de 1180 px;
- grids de quatro colunas reduzem para duas e depois uma conforme o conteúdo exigir;
- bento grids podem combinar cartões de tamanhos diferentes;
- heroes podem usar composição em duas colunas no desktop e uma no mobile;
- dashboards e mockups devem simplificar detalhes decorativos no mobile;
- superfícies claras podem interromper páginas predominantemente escuras para melhorar leitura e confiança;
- no máximo dois ou três padrões de fundo por página.

Padrões permitidos:

- grid sutil com glow;
- gradiente escuro;
- noise muito discreto;
- linhas de conexão;
- formas ampliadas do símbolo;
- pontos ou partículas leves.

---

# 6. Hero

O hero principal deve combinar:

- eyebrow curto;
- H1 de alto impacto;
- palavra ou trecho estratégico em gradiente;
- texto de apoio direto;
- CTA primário e secundário;
- painel visual que una crescimento e operação.

O painel pode conter KPIs, gráfico, notificação de lead e status de automação, desde que qualquer dado ilustrativo seja claramente conceitual e não pareça resultado real de cliente.

---

# 7. Componentes visuais

## 7.1 Botões

- primário: gradiente azul/ciano e texto escuro de alto contraste;
- secundário: fundo translúcido ou outline;
- ghost: texto com seta ou indicador de direção;
- WhatsApp: reconhecível, porém integrado à identidade da marca.

Todos precisam de estados default, hover, focus-visible, active, disabled e loading quando aplicável.

## 7.2 Cards e superfícies

- card escuro;
- card claro;
- card glass moderado;
- card com borda ou glow controlado;
- card elevado;
- painel de dashboard;
- floating panel;
- bento card;
- container com conteúdo e mockup.

Hover pode elevar o card em poucos pixels e reforçar borda/glow. A interação não pode ser essencial para acessar o conteúdo.

## 7.3 ServiceCard e PremiumIcon

Cada solução central deve possuir ícone SVG próprio em container premium de aproximadamente 58 × 58 px no desktop, com:

- cantos arredondados;
- gradiente azul/ciano;
- grid interno leve;
- pequeno ponto de destaque;
- glow discreto;
- animação curta no hover.

Não utilizar emojis como ícones finais.

## 7.4 Badges e estados

Variantes visuais mínimas:

- neutro;
- sucesso;
- informação;
- alerta;
- erro;
- ativo;
- automatizado;
- em andamento;
- sob medida.

## 7.5 Formulários

Na P0, o desenho deve cobrir somente os campos e estados definidos no FSD para o formulário curto.

Inputs, selects e textareas usam fundo escuro translúcido, borda discreta, raio aproximado de 12 px e foco com borda ciano mais anel visível.

O campo de faixa de investimento mostrado no protótipo não integra o formulário P0. Upload e formulário multi-step também não integram a P0.

## 7.6 FAQ

Accordion simples, com pergunta em botão, indicador `+`/`−`, divisórias discretas e resposta legível. O comportamento e ARIA seguem o FSD.

---

# 8. Dashboards e gráficos ilustrativos

Dashboards são parte relevante da linguagem visual, mas não prova social.

Podem usar:

- KPI cards;
- line ou area chart;
- barras simples;
- status de automação;
- notificações;
- tabelas de processo;
- indicadores de tempo ou eficiência.

Regras:

- números ilustrativos devem ser identificados visualmente como demonstração;
- páginas de case só exibem dados reais, comprovados e autorizados;
- não usar biblioteca de gráficos apenas para decoração;
- preferir SVG e CSS;
- não criar dashboards gigantes ou densos.

---

# 9. Fluxos e integrações

Nodes devem parecer componentes simples de software, conectados por linhas azul/ciano.

Fluxo tecnológico de referência:

`Formulário → Validação → CRM → WhatsApp → Equipe comercial`

Fluxo de captação P0:

`Anúncio → Landing Page → Mensuração → WhatsApp/Formulário → Oportunidade`

Não incluir “Venda” como etapa ou resultado garantido.

No mobile, permitir empilhamento ou rolagem horizontal acessível quando necessário.

---

# 10. Cases e mockups

O case deve combinar:

- mockup ou screenshot;
- categoria;
- problema;
- solução;
- entregáveis;
- resultado somente quando confiável e autorizado;
- CTA para o case completo quando a página existir.

Usar browser mockup, smartphone mockup ou composição multi-device conforme o projeto. O texto essencial nunca deve existir apenas dentro da imagem.

Sem material oficial, placeholders podem ser usados apenas durante desenvolvimento e revisão. Eles devem ser claramente identificados e não podem permanecer na publicação final.

---

# 11. Pricing

Na P0, pricing cards públicos são permitidos apenas para:

- Site Essencial — a partir de R$ 990;
- Site Empresarial — a partir de R$ 1.500.

O card de Captação Digital com R$ 750/mês existente no protótipo é somente uma exploração visual e não deve ser reproduzido publicamente na P0.

Não criar tabela de preço fixo para sistemas, automações complexas, diagnóstico ou suporte de software.

---

# 12. Movimento e microinterações

Permitido:

- elevação curta no hover;
- borda ou glow sutil;
- reveal por opacidade e deslocamento leve;
- stagger moderado;
- gráficos sendo desenhados;
- conectores animados;
- underline ou seta de CTA;
- formação discreta do símbolo quando não prejudicar LCP.

Priorizar `transform` e `opacity`. Respeitar `prefers-reduced-motion`. Conteúdo e conversão não podem depender de animação.

---

# 13. Responsividade e acessibilidade visual

- validar de 320 px a desktop amplo;
- não remover conteúdo essencial no mobile;
- evitar overflow horizontal não intencional;
- manter áreas de toque confortáveis;
- garantir contraste WCAG 2.2 AA;
- manter foco visível;
- não usar apenas cor para comunicar estado;
- reservar dimensões de imagens e mockups;
- adaptar tabelas com wrapper rolável ou composição alternativa;
- ocultar apenas detalhes decorativos que não alterem a mensagem.

---

# 14. Placeholders e condição de publicação

Enquanto imagens oficiais não estiverem disponíveis, a implementação pode usar placeholders para preservar layout e proporção durante desenvolvimento.

Regras:

- placeholders devem estar claramente marcados para revisão;
- não podem simular cliente, depoimento, pessoa ou resultado real;
- não podem permanecer em produção;
- a publicação final exige foto do fundador, materiais autorizados dos cases e imagens OG definitivas;
- logos aprovados devem usar os PNGs existentes em `assets/logo/`.

---

# 15. Exclusões visuais da P0

Não implementar na P0:

- upload de arquivos;
- formulário multi-step;
- campo de faixa de investimento no formulário geral;
- preço público de Captação Digital;
- “Venda” como resultado garantido no funil;
- métricas ilustrativas apresentadas como reais;
- depoimentos ou logos de clientes sem autorização;
- seletor de tema;
- animações pesadas ou dependências visuais não aprovadas.
