# Registro de erros e soluções

## 23/08/2026 - Título escuro invisível na seção clara de projetos

- Sintoma: o H2 “Tecnologia que já saiu do papel” ocupava espaço, mas permanecia branco sobre a superfície clara.
- Causa: o heading global definia cor própria e não herdava a cor aplicada apenas ao container da seção.
- Solução aplicada: definir explicitamente `color: var(--ink)` também no H2 dentro de `.projects` e revalidar no navegador.
- Como evitar no futuro: ao alternar superfícies escuras e claras, testar o componente completo e seus filhos com cores explícitas, não apenas a cor herdada do container.

Use este arquivo para registrar erros relevantes, causa, solução efetiva e prevenção. Não registrar segredos, credenciais, payloads de formulário ou dados pessoais.

## 25/08/2026 - Comando PowerShell de auditoria com pipe vazio

- Sintoma: a primeira execução da validação dos JSON-LD falhou com erro de parser sobre elemento pipe vazio.
- Causa: a atribuição de resultados do `foreach` foi combinada incorretamente com um pipe na mesma expressão.
- Solução aplicada: separar a coleta dos resultados da formatação da tabela e executar novamente a mesma checagem.
- Como evitar no futuro: construir comandos PowerShell em etapas quando houver `foreach`, blocos `try/catch` e pipes na mesma linha.

## <data> - <título curto do erro>

- Sintoma:
- Causa:
- Solução aplicada:
- Como evitar no futuro:

## 21/08/2026 - `rg` do Windows sem permissão dentro do WSL

- Sintoma: o inventário inicial falhou porque o `rg` resolvido pelo `PATH` apontava para um executável do aplicativo Windows sem permissão no WSL.
- Causa: precedência de um executável Windows no `PATH` da sessão WSL.
- Solução aplicada: usar `find`, `sed` e comandos nativos de leitura, sem alterar o projeto.
- Como evitar no futuro: verificar `command -v rg` no WSL e usar ferramenta nativa disponível se o caminho não for executável.

## 21/08/2026 - Editor de patch sem acesso ao caminho UNC do projeto

- Sintoma: o utilitário de patch do host retornou acesso negado ao tentar editar `index.html` diretamente no caminho UNC.
- Causa: limitação de acesso do editor do host ao sistema de arquivos exposto pelo WSL, apesar de o workspace estar autorizado.
- Solução aplicada: criar versões temporárias com o utilitário de patch na área autorizada e aplicar ao projeto o diff resultante com `git apply` dentro do WSL.
- Como evitar no futuro: em workspaces UNC, testar uma alteração pequena antes de um patch extenso e usar o fluxo de diff aplicado no WSL quando o acesso direto falhar.

## 21/08/2026 - Aspas e variáveis expandidas entre PowerShell e Bash

- Sintoma: comandos compostos de inspeção, validação e criação em lote falharam com aspas não fechadas ou variável de loop vazia.
- Causa: o PowerShell interpretou aspas, substituições e variáveis antes de repassar o comando ao Bash no WSL.
- Solução aplicada: separar comandos, evitar substituições aninhadas e aplicar os seis SVGs com caminhos explícitos.
- Como evitar no futuro: preferir comandos curtos e explícitos ao atravessar PowerShell e Bash; não usar variáveis Bash em strings PowerShell expansíveis.

## 21/08/2026 - Node.js ausente no WSL

- Sintoma: `node --check` não pôde ser executado dentro do WSL.
- Causa: Node.js não está instalado nesse ambiente e não é dependência obrigatória do projeto.
- Solução aplicada: validar todos os módulos com o executável Node.js empacotado do workspace, sem instalar dependências no projeto.
- Como evitar no futuro: verificar `command -v node` antes do teste e usar o runtime empacotado quando disponível.

## 21/08/2026 - Controlador do navegador interno não inicializou

- Sintoma: a automação do navegador falhou antes de abrir a Home, informando que não conseguiu criar os arquivos temporários do kernel.
- Causa: incompatibilidade do controlador com o contexto atual do workspace UNC; a falha ocorreu até em uma verificação mínima, antes de qualquer navegação.
- Solução aplicada: manter as validações estáticas, de sintaxe e HTTP; registrar a homologação visual e interativa como pendência manual, sem substituir o navegador solicitado por outro controlador.
- Como evitar no futuro: executar a homologação em um workspace acessível ao controlador do navegador ou validar manualmente no navegador com servidor HTTP local.

## 22/08/2026 - Primeira dobra com hierarquia desproporcional

- Sintoma: em um viewport desktop baixo, o H1 quebrava em muitas linhas, dominava quase toda a altura e empurrava texto, CTAs e painel visual para fora da primeira dobra.
- Causa: combinação de `font-size` global com máximo de 5,75 rem, largura de 12 caracteres, espaçamento amplo entre colunas e padding vertical orientado apenas pela largura da viewport.
- Solução aplicada: definir escala específica menor para o H1 do hero, ampliar sua largura útil, compactar gaps e padding, equilibrar a proporção das colunas e criar uma media query por altura para desktops com até 44 rem.
- Como evitar no futuro: validar heroes também por altura de viewport, especialmente em notebooks e capturas panorâmicas, não apenas por largura.

## 23/08/2026 - Screenshots distorcidos por proporções forçadas

- Sintoma: imagens de projetos com dimensões diferentes apareciam esticadas, recortadas ou visualmente comprometidas; a montagem de interfaces no hero também perdeu clareza.
- Causa: uso de `aspect-ratio`, alturas fixas e `object-fit: cover` em screenshots com proporções distintas.
- Solução aplicada: restaurar o hero conceitual anterior, remover proporções fixas e excluir as sobreposições criadas por CSS; cada projeto agora exibe um único screenshot principal em fluxo normal.
- Como evitar no futuro: tratar screenshots como evidência de interface, preservando sua proporção original e validando separadamente imagens desktop, mobile e de página longa.

## 24/08/2026 - Formulário sem layout e HTML aninhado incorretamente

- Sintoma: labels e campos apareciam comprimidos em uma única linha, o CTA envolvia o formulário e o painel de privacidade podia cobrir a página.
- Causa: a folha de estilos do formulário não estava vinculada, as seções foram inseridas com fechamento incorreto e o CSS do painel sobrescrevia o atributo `hidden`.
- Solução aplicada: criar e vincular `assets/css/pages/form.css`, reorganizar as seções no HTML, adicionar regra explícita para elementos de consentimento ocultos e validar em desktop/mobile.
- Como evitar no futuro: validar visualmente cada componente novo em servidor HTTP e conferir a hierarquia final do DOM antes de encerrar a fase.

---
## 24/08/2026 - Porta do servidor local já estava em uso

- Sintoma: uma nova tentativa de iniciar o servidor na porta 8765 retornou `Address already in use`.
- Causa: já havia um servidor local ativo nessa porta.
- Solução aplicada: reutilizar o servidor existente para a validação no navegador.
- Como evitar no futuro: verificar a porta antes de iniciar outra instância e reutilizar o servidor ativo quando adequado.

---
