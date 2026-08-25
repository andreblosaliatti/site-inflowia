# Inventário de insumos do projeto

## Assets adicionados e utilizados — 23/08/2026

- Impress: dashboard, orçamento, login e logo.
- MedicFlow: dashboard, agenda, lista, login, landing page e logo.
- Leidy Cleaner: Home, áreas de cliente/profissional, telas mobile e logos.
- Entre um Lugar e Outro: Home, roteiros, conteúdo e logo.
- PrintGráfik: Home, empresa, produtos, mobile, fachada e logo.
- Avant: telas mobile e marca disponíveis para uso futuro.

Os materiais foram integrados à Home em ambiente não indexável. A autorização editorial final de nomes, logos e screenshots continua obrigatória antes da publicação.

## Insumos editoriais aprovados — 24/08/2026

- Depoimento da MedicFlow fornecido para publicação na Home.
- Depoimento da PrintGráfik fornecido para publicação na Home.
- Depoimento do Sistema de Gestão para Gráfica Digital fornecido para publicação na Home.
- Decisão de não exibir o fundador ou informações pessoais na Home.

## Revisão estratégica V2 — 22/08/2026

- Disponíveis: `PRD_InFlowIA_Site_v2.md`, `FSD_v2.md` e Home tecnológica V2.
- Pendente: autorização e materiais dos projetos de tecnologia, web e crescimento.
- Pendente: decisão de compatibilidade para `/cases/`, `/automacoes/` e `/sistemas-automacao/` antes do deploy.
- Pendente: implementação das novas páginas internas; não foram criados placeholders públicos.

> Este inventário registra os arquivos encontrados em `docs/` em 21/08/2026. A pasta `docs/` é de documentação e apoio e não deve ser publicada nem tratada automaticamente como área de assets do site. Qualquer recurso necessário em execução deverá ser copiado ou derivado, durante a futura construção, para a área pública definida no FSD.

| Arquivo | O que é | Usado pelo sistema em execução? | Onde será usado | Observações |
| ------- | ------- | ------------------------------- | --------------- | ----------- |
| `FSD.md` | Especificação funcional e técnica principal, versão 1.2. | Não | Documentação e orientação da implementação | Define stack, arquitetura, rotas, componentes, integrações, restrições, critérios de aceitação e ordem sugerida de codificação. Validado para codificação; publicação condicionada aos insumos finais. |
| `DESIGN.md` | Sistema visual oficial extraído e consolidado a partir do protótipo HTML aprovado. | Não | Documentação visual para todas as páginas | Subordinado ao FSD em escopo, comportamento, regras de negócio e restrições técnicas. |
| `Design System — Elementos Gráficos InflowIA.md` | Checklist conceitual anterior do design system. | Não | Referência visual complementar | Seus itens aspiracionais foram filtrados no DESIGN oficial; upload e formulário multi-step permanecem fora da P0. |
| `inflowia-design-system-premium.html` | Protótipo estático autocontido aprovado como referência visual, com tokens, componentes, dashboards, fluxos, cases, pricing, superfícies claras e FAQ. | Não, como arquivo | Referência visual e de interação | Não deve ser publicado como página do site nem copiado literalmente. Contém um PNG Base64 do símbolo, mas a implementação deve usar os logos PNG já existentes em `assets/logo/`. Não foram encontradas dependências HTTP externas. |
| `DECISOES_TECNICAS.md` | Registro aprovado das decisões técnicas que deram origem ao FSD. | Não | Documentação e rastreabilidade técnica | Confirma site multipágina estático em HTML5, CSS3 e JavaScript Vanilla, GitHub Pages, Formspree, GTM/GA4, sem framework, backend, banco, CMS ou build obrigatório. |
| `DECISOES_TECNICAS.md:Zone.Identifier` | Metadado de zona de download criado pelo Windows. | Não | Nenhum | Não é insumo funcional, técnico nem visual do produto. Pode ser removido futuramente como limpeza documental, mediante autorização. |
| `Design System — Elementos Gráficos InflowIA.md:Zone.Identifier` | Metadado de zona de download criado pelo Windows. | Não | Nenhum | Não é insumo do produto. Pode ser removido futuramente como limpeza documental, mediante autorização. |
| `FSD (2).md:Zone.Identifier` | Metadado de zona de download órfão, associado a um arquivo `FSD (2).md` que não está presente. | Não | Nenhum | Não é uma segunda versão do FSD nem contém especificação. Pode ser removido futuramente como limpeza documental, mediante autorização. |
| `inflowia-design-system-premium.html:Zone.Identifier` | Metadado de zona de download criado pelo Windows. | Não | Nenhum | Não é insumo do produto. Pode ser removido futuramente como limpeza documental, mediante autorização. |
| `INSUMOS.md` | Este inventário de documentação e recursos de apoio. | Não | Documentação e validação dos insumos | Deve ser atualizado quando novos documentos, logos, imagens, ícones, fotos, screenshots ou materiais de cases forem adicionados a `docs/`. |

## Recursos de execução ainda não encontrados como arquivos separados

O FSD exige ou prevê os itens abaixo, mas eles não estão presentes em `docs/` como arquivos próprios:

- favicon;
- screenshots e logos autorizados dos cases;
- mockups desktop e mobile;
- ícones premium;
- imagens Open Graph;
- texto jurídico final da Política de Privacidade;
- textos finais do mecanismo de consentimento.

O PNG embutido no protótipo HTML permanece apenas como referência. A implementação deve usar os logos aprovados já existentes fora de `docs/`.

## Recursos aprovados já encontrados fora de `docs/`

| Arquivo | O que é | Usado pelo sistema em execução? | Onde será usado | Observações |
| --- | --- | --- | --- | --- |
| `assets/logo/logo-solo.png` | Símbolo isolado da InFlowIA. | Sim | Favicon, navegação e composições da marca | Fonte PNG aprovada. |
| `assets/logo/logo-vertical.png` | Logo em composição vertical. | Sim, quando adequado | Composições institucionais ou espaços verticais | Usar apenas quando a proporção do layout justificar. |
| `assets/logo/loro-horizontal.png` | Logo em composição horizontal. | Sim | Cabeçalho e rodapé | O nome parece conter erro de digitação; eventual renomeação fica para a futura construção. |

## Pendências de identificação e uso

1. Fornecer screenshots, logos e autorizações dos cases, mockups e imagens OG.
2. Definir e criar o e-mail comercial.
3. Endpoint público do Formspree recebido e configurado em 25/08/2026.
4. Fornecer Política de Privacidade e textos finais de consentimento antes da publicação.
5. Confirmar GTM, GA4, LinkedIn e site pessoal quando disponíveis.
