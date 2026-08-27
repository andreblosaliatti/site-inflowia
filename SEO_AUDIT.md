# Auditoria Técnica de SEO

## Estado inicial

- O domínio definido em `CNAME` é `https://inflowia.com.br`.
- Foram encontrados cinco HTML executáveis: Home, Aplicativos & Plataformas, Automações & Integrações, Desenvolvimento Web e Sistemas Sob Medida.
- Todas as cinco páginas tinham `lang` e viewport, mas estavam com `noindex,nofollow`.
- Havia titles e descriptions, porém sem canonical, Open Graph, Twitter Cards ou structured data.
- `robots.txt`, `sitemap.xml`, `404.html` e `site.webmanifest` não existiam no filesystem auditado.
- Não há favicon nomeado nem imagem Open Graph dedicada em 1200x630. O projeto possui o símbolo oficial e logos PNG.
- Os diretórios preparados sem `index.html` não são páginas publicáveis e foram excluídos do sitemap.
- Não foram encontrados URLs de produção com `localhost`, `127.0.0.1` ou `.local`.
- Links externos com `target="_blank"` já usam `noopener noreferrer`.

## Alterações realizadas

- Removido o bloqueio acidental de indexação das cinco páginas implementadas.
- Adicionados titles únicos e orientados à intenção de cada serviço.
- Adicionados canonical absolutos para o domínio do `CNAME`.
- Adicionados Open Graph e Twitter Cards consistentes por página.
- Adicionado `Organization` e `WebSite` na Home, com Instagram oficial já presente no site.
- Adicionado `FAQPage` na Home usando exclusivamente as perguntas e respostas visíveis.
- Adicionado `Service` nas quatro páginas de solução.
- Adicionadas referências ao símbolo oficial como favicon e ícone do manifest.
- Criado `404.html` compatível com GitHub Pages, sem redirecionamento automático.
- Criados robots e sitemap com URLs limpas e absolutas.

## Arquivos criados

- `robots.txt`
- `sitemap.xml`
- `site.webmanifest`
- `404.html`
- `SEO_AUDIT.md`

## Arquivos modificados

- `index.html`
- `aplicativos-plataformas/index.html`
- `automacoes-integracoes/index.html`
- `desenvolvimento-web/index.html`
- `sistemas-sob-medida/index.html`

## Metadados

| Rota | Title | Description |
| --- | --- | --- |
| `/` | InFlowIA \| Desenvolvimento de software, sistemas, apps e web | Desenvolvimento de software, sistemas sob medida, aplicativos, sites e automações para transformar necessidades empresariais em tecnologia funcional. |
| `/aplicativos-plataformas/` | Desenvolvimento de Aplicativos e Plataformas \| InFlowIA | Desenvolvimento de aplicativos e plataformas digitais para transformar uma ideia em produto. |
| `/automacoes-integracoes/` | Automação de Processos e Integrações \| InFlowIA | Automações, integrações e APIs para conectar ferramentas e organizar fluxos. |
| `/desenvolvimento-web/` | Criação de Sites e Desenvolvimento Web \| InFlowIA | Desenvolvimento de sites, landing pages, portais e experiências web responsivas. |
| `/sistemas-sob-medida/` | Sistemas Sob Medida para Empresas \| InFlowIA | Desenvolvimento de sistemas sob medida para organizar processos, regras e informações. |

## Structured Data

- Home: `Organization`, `WebSite` e `FAQPage`.
- Serviços: `Service` em Aplicativos & Plataformas, Automações & Integrações, Desenvolvimento Web e Sistemas Sob Medida.
- Breadcrumbs não foram adicionados porque a interface atual não exibe breadcrumbs.

## Imagens

- Imagens informativas existentes já possuem `alt`, `width`, `height` e, quando abaixo da dobra, `loading="lazy"`.
- O logo oficial foi usado como fallback social e favicon.
- Pendente: criar e aprovar imagens OG reais, preferencialmente 1200x630, sem inventar conteúdo de case.
- Pendente: fornecer favicon dedicado nos tamanhos 16x16, 32x32 e apple-touch-icon, caso desejado.

## Links

- Não foram encontradas referências de produção a localhost; as âncoras relativas quebradas das páginas de serviço foram corrigidas para destinos na Home.
- As páginas de serviço apontam para a Home e para soluções existentes.
- A Home aponta para as quatro rotas implementadas.
- Rotas preparadas sem HTML não receberam links públicos novos nem entraram no sitemap.

## Pendências

- Aprovar a publicação dos nomes, logos, screenshots e depoimentos de projetos.
- Fornecer imagem OG final e favicons dedicados.
- Adicionar verificação do Google Search Console quando o código real for fornecido.
- Confirmar publicação definitiva, HTTPS e cobertura das URLs no Search Console.
- Implementar páginas ainda planejadas antes de adicioná-las ao sitemap.

## Checklist final

- [x] `robots.txt` existe
- [x] sitemap existe e usa URLs absolutas
- [x] canonical em todas as páginas indexáveis
- [x] title único
- [x] description por página
- [x] H1 presente nas páginas implementadas
- [x] Open Graph e Twitter Cards
- [x] alt e dimensões nas imagens auditadas
- [x] lazy loading abaixo da dobra
- [x] links externos seguros
- [x] Organization, WebSite e Service aplicáveis
- [x] 404 compatível com GitHub Pages
- [x] `lang="pt-BR"` e viewport
- [x] nenhuma página pública implementada com noindex acidental
- [x] nenhuma URL local em SEO de produção
- [x] sem dados estruturados inventados
- [x] manifest criado sem transformar o site em PWA
- [ ] favicon dedicado e imagem OG final
- [ ] verificação do Search Console
- [x] sitemap pronto para Search Console
