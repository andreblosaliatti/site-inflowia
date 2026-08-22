# Site institucional da InFlowIA

Site institucional e comercial multipágina da InFlowIA, em HTML5, CSS3 e JavaScript Vanilla, destinado ao GitHub Pages.

## Estado atual

A fundação técnica e a Home V2 estão implementadas. O posicionamento vigente prioriza desenvolvimento de sistemas, aplicativos, plataformas, web, automações e integrações; Crescimento Digital é complementar. A página permanece não indexável até a fase de publicação, e as páginas internas serão construídas conforme `docs/PLANO.md`.

As fontes de produto vigentes são `docs/PRD_InFlowIA_Site_v2.md` e `docs/FSD_v2.md`. O `docs/FSD.md` permanece preservado como histórico e referência para regras não substituídas.

## Stack

- HTML5 semântico, CSS3 nativo mobile-first e JavaScript Vanilla com ES Modules.
- Sem backend próprio, banco, CMS, framework ou build obrigatório.
- Formspree, GTM e GA4 entram nas fases previstas.
- Produção prevista em `https://www.inflowia.com.br` via GitHub Pages.

## Como rodar localmente

Use servidor HTTP na raiz; não valide por `file://`. Pode ser Live Server ou, se Python já estiver disponível, `python3 -m http.server 8000`. Abra o endereço informado, normalmente `http://localhost:8000/`.

Não há dependências, migrações ou build nesta fase.

## Estrutura

- `index.html`: ponto de entrada e futura Home.
- `assets/css/`: tokens, base, layout, componentes e estilos por página.
- `assets/js/`: configuração pública e módulos.
- `assets/logo/`: logos aprovados.
- `assets/images/` e `assets/icons/`: recursos por finalidade.
- Diretórios na raiz: rotas P0/P1.
- `docs/`: especificações e arquivos vivos; não é pasta de assets.

## Como validar

1. Inicie servidor HTTP na raiz.
2. Confirme que a Home abre sem erros ou overflow e que as âncoras do menu funcionam.
3. Verifique o console do navegador.
4. Nas fases funcionais, execute os checklists do FSD e do plano.

## Publicação

Somente na Fase 7, pela branch `main`, após validar P0, insumos, domínio e HTTPS. `CNAME` só será criado com o domínio configurado. Antes do deploy, deve-se impedir que `docs/` seja exposta como conteúdo do site.

## Adicionar uma página

1. Confirme escopo e fase.
2. Crie/preencha o `index.html` da rota.
3. Replique Header/Footer e ajuste `aria-current`.
4. Adicione apenas estilos específicos necessários.
5. Defina metadados, canonical, H1 e dados estruturados aplicáveis.
6. Teste links, teclado, responsividade, conversão e tracking.
7. Inclua no sitemap somente quando publicada.

## Adicionar um case

1. Confirme autorização de nome, logo, screenshots, métricas e depoimento.
2. Remova dados pessoais.
3. Use métricas somente com evidência.
4. Crie rota individual apenas com material suficiente.
5. Atualize links, metadados e sitemap na publicação.

## Manutenção

- Tokens: `assets/css/tokens.css`.
- Logos: `assets/logo/`.
- Configuração pública: `assets/js/config.js`.
- Estado: `docs/STATUS.md`.
- Nunca adicionar senhas, tokens privados, chaves ou credenciais.
