# Controle de estoque

Sistema mobile-first em Svelte 5 + TypeScript, usando Firebase Authentication, Cloud Firestore e Cloudflare R2 para imagens.

## Configuração local

Crie um arquivo `.env` na raiz:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APPCHECK_SITE_KEY=... # opcional
```

No Vercel, configure também estas variáveis de ambiente para as funções de servidor (não use o prefixo `VITE_`):

```env
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
CLOUDFLARE_ACCOUNT_ID=...
R2_BUCKET=...
R2_PUBLIC_BASE_URL=https://...
```

`VITE_FIREBASE_APPCHECK_SITE_KEY` é opcional. Quando configurada, a chave reCAPTCHA v3 do Firebase App Check é inicializada no frontend.

O `CLOUDFLARE_ACCOUNT_ID` identifica a conta usada no endpoint S3 do R2; `R2_ACCOUNT_ID` também é aceito como alternativa. O bucket R2 precisa estar acessível pelo domínio HTTPS configurado em `R2_PUBLIC_BASE_URL`. Nas funções do Vercel, o projeto Firebase pode ser definido por `VITE_FIREBASE_PROJECT_ID` ou pelo alias `FIREBASE_PROJECT_ID`. As chaves R2 são usadas somente pelas funções `/api/images/*` do Vercel; nunca as inclua no frontend. As funções validam o token Firebase e confirmam que o perfil administrativo ou de funcionário está ativo antes de acessar o bucket. A leitura de imagens salvas para o cadastro assistido por IA passa pelo endpoint autenticado `/api/images/read`, sem depender de CORS do domínio público do R2.

No Firebase Console, habilite **Authentication > Sign-in method > E-mail/senha** e crie o banco em **Firestore Database**. Depois, na raiz deste repositório, publique as regras e índices:

```sh
npx firebase-tools login
npx firebase-tools deploy --only firestore:rules,firestore:indexes --project estoque-armazem
```

O comando publica somente as regras e índices do Firestore; não publica nem executa Cloud Functions. Os índices compostos usados pelas consultas estão em `firestore.indexes.json`.

O frontend e o arquivo `vercel.json` também precisam ser publicados no Vercel (por exemplo, enviando as alterações para a branch conectada ao projeto). O PWA atualizará as abas abertas ao detectar a nova versão; se uma aba ainda mostrar o painel antigo após a publicação, feche e reabra o site ou faça uma atualização forçada do navegador.

## Almoxarifado (planilha)

As integrações abaixo usam uma conta de serviço do Google. Essa conta fica responsável por ler a planilha e consultar o Firestore no servidor; ela não deve ser adicionada ao frontend.

### 1. Preparar a planilha

Crie uma planilha e deixe as três abas abaixo com estes nomes exatos, sem acentos:

1. `Exportacao`
2. `Ajustes`
3. `Sinonimos`

#### Aba `Exportacao`: saldo importado da empresa

Preencha a aba assim. A linha 2 fica vazia:

| Célula/linha | O que colocar |
|---|---|
| A1 | `Exportado em` |
| B1 | Data e hora em que a exportação foi gerada, por exemplo `07/12/2026 08:00` |
| Linha 3 | Cabeçalhos da exportação, incluindo `Codigo` (ou `Código`) e `Quantidade` (ou `Qtd`) |
| Linha 4 em diante | Uma peça por linha, com o código e a quantidade correspondente |

`Codigo` e `Quantidade` são obrigatórios. Mantenha também a coluna `Nome` da exportação, se existir: ela permite mostrar o nome do produto nos resultados; sem ela, o site mostra o código. As outras colunas da exportação podem permanecer. Depois da configuração inicial, a equipe atualiza esta aba diariamente com a nova exportação; o site não altera o arquivo original da empresa.

#### Aba `Ajustes`: histórico automático do site

Na linha 1, escreva um cabeçalho em cada coluna:

| Coluna | Cabeçalho |
|---|---|
| A | `Data do fato` |
| B | `Registrado em` |
| C | `Codigo` |
| D | `Tipo` |
| E | `Variacao` |
| F | `Motivo` |
| G | `Feito por` |
| H | `Chave da operacao` |

Não preencha as linhas abaixo dos cabeçalhos: o site acrescenta cada entrada ou retirada no final da aba. Nunca edite, apague nem reordene essas linhas.

#### Aba `Sinonimos`: nomes alternativos para a busca

Na linha 1, coloque `Digitado` na coluna A e `Use este termo` na coluna B. A partir da linha 2, adicione os pares que a equipe precisar. Por exemplo:

| Digitado | Use este termo |
|---|---|
| `2cv` | `2 CV` |

Consulte [docs/almoxarifado.md](./docs/almoxarifado.md) para detalhes sobre datas, quantidades e a atualização diária da exportação.

### 2. Ativar a API do Google Sheets

1. Entre no [Google Cloud Console](https://console.cloud.google.com/).
2. Selecione o mesmo projeto do Firebase do aplicativo.
3. Abra **APIs e serviços > Biblioteca**.
4. Pesquise por **Google Sheets API** e clique em **Ativar**.

A API precisa estar ativada no projeto que possui a conta de serviço usada pelo Vercel.

### 3. Criar e proteger a conta de serviço

1. No Google Cloud Console, abra **IAM e administração > Contas de serviço**.
2. Clique em **Criar conta de serviço**.
3. Dê um nome identificável, por exemplo `estoque-almoxarifado-vercel`.
4. Conclua a criação e abra a conta criada.
5. Vá em **Chaves > Adicionar chave > Criar nova chave**.
6. Selecione o formato **JSON** e faça o download do arquivo.

Anote o e-mail da conta criada. Ele termina em `iam.gserviceaccount.com`. Esse arquivo JSON contém credenciais privadas:

- Nunca coloque o arquivo ou seu conteúdo no Git.
- Nunca coloque o conteúdo no frontend.
- Não use o `.env` versionado para a chave real.
- A chave também dá acesso ao Firestore; trate-a como uma credencial administrativa.

### 4. Compartilhar a planilha

1. Abra a planilha no Google Sheets.
2. Clique em **Compartilhar**.
3. Informe o e-mail da conta de serviço terminado em `iam.gserviceaccount.com`.
4. Selecione a permissão **Editor**.
5. Envie o compartilhamento.

Depois, abra **Dados > Proteger intervalos** e proteja a aba `Ajustes` contra alterações manuais. Somente o aplicativo, usando a conta de serviço, poderá adicionar linhas.

### 5. Configurar o Vercel

1. Entre no projeto no Vercel.
2. Abra **Settings > Environment Variables**.
3. Adicione `GOOGLE_SERVICE_ACCOUNT_JSON`:
   - o nome exato é `GOOGLE_SERVICE_ACCOUNT_JSON`;
   - cole o conteúdo inteiro do arquivo JSON baixado, começando com `{` e terminando com `}`;
   - não cole apenas o valor de `private_key`, não remova `{` ou `}` e não adicione aspas em volta de todo o conteúdo;
   - mantenha as quebras de linha do campo `private_key` exatamente como estão no arquivo;
   - no Vercel, cole o JSON em uma única variável; não crie uma variável separada para cada campo.
4. Adicione `SHEET_ID`:
   - o nome exato é `SHEET_ID`;
   - copie apenas a parte da URL entre `/d/` e `/edit`;
   - em `https://docs.google.com/spreadsheets/d/ABC123/edit#gid=0`, o valor é `ABC123`.
5. Selecione os ambientes onde o projeto deve funcionar, normalmente Production e Preview.
6. Faça um novo deploy para aplicar as variáveis.

Exemplo de identificação da planilha:

```text
https://docs.google.com/spreadsheets/d/ABC123/edit
                                       ^^^^^^
                                      SHEET_ID
```

## Busca com IA (Gemini)

A IA interpreta perguntas sobre o almoxarifado e os produtos ativos do site, mas não grava lançamentos. Quando a busca inicial não encontra itens ou encontra correspondências fracas, o Gemini pode expandir os termos; o servidor então busca novamente nos estoques reais e pede ao modelo para selecionar os resultados. Se o modelo textual primário falhar, a aplicação tenta `gemini-3.1-flash-lite`; o Live tenta `gemini-3.8-live` se `gemini-4-live` falhar ao iniciar. A busca normal fica como fallback quando a IA e a reserva estão indisponíveis ou a IA está desligada; códigos exatos continuam sendo tratados diretamente. Retiradas e entradas do almoxarifado continuam exigindo o cartão de confirmação; movimentações de produtos do site usam o fluxo já existente.

### Criar a chave no AI Studio

1. Acesse [Google AI Studio](https://aistudio.google.com/) e entre com a conta Google da equipe.
2. No Playground, escolha ou associe um projeto Google Cloud. Não é necessário criar um app: o Playground serve para testar perguntas; a aplicação chama a Gemini API pelo servidor.
3. Abra **Get API key** e selecione **Create API key**. Escolha o projeto associado ao ambiente do aplicativo.
4. Copie a chave uma única vez e guarde-a como segredo. Não a envie por chat, não a coloque no repositório e não a use em código do navegador.

### Modelo e limites

- Use `AI_MODEL=gemini-3.5-flash-lite`. Confira os limites atuais em **AI Studio > Rate limits**; eles dependem do projeto e podem mudar.
- `AI_DAILY_LIMIT=0` mantém o modelo desligado. Cada usuário também tem limite de 10 perguntas por minuto; `AI_RPM_LIMIT=7` limita chamadas por instância.
- Uma busca com correspondência fraca pode usar uma chamada extra do Gemini para expandir termos antes de selecionar itens; a leitura de fotos, quando necessária, também conta separadamente. Falhas do provedor (por exemplo, 429/5xx) tentam o modelo reserva e consomem chamadas adicionais; `AI_DAILY_LIMIT` continua sendo um limite geral do app e não é ultrapassado para tentar a reserva.
- Para desligar a IA sem interromper a busca normal, defina `AI_DAILY_LIMIT=0` no Vercel e faça um novo deploy. A API passa a responder com fallback para busca simples; o A5 e a pesquisa normal continuam funcionando.

### Configurar no Vercel

1. Abra o projeto no Vercel e vá a **Settings > Environment Variables**.
2. Crie as variáveis abaixo nos ambientes desejados. `GOOGLE_SERVICE_ACCOUNT_JSON`, `SHEET_ID` e as variáveis de imagem também são necessárias às funções indicadas:

| Variável | Valor ou finalidade |
|---|---|
| `GOOGLE_SERVICE_ACCOUNT_JSON` | Conteúdo completo do JSON da conta de serviço; somente no Vercel |
| `SHEET_ID` | ID da planilha Google |
| `VITE_FIREBASE_PROJECT_ID` ou `FIREBASE_PROJECT_ID` | ID do projeto Firebase no servidor |
| `R2_PUBLIC_BASE_URL` | URL HTTPS pública do bucket R2 |
| `GEMINI_API_KEY` | Chave criada no AI Studio; somente no Vercel |
| `AI_MODEL` | `gemini-3.5-flash-lite` |
| `AI_DAILY_LIMIT` | Limite diário aprovado; `0` desliga a IA |
| `AI_RPM_LIMIT` | `7` |
| `AI_FOTOS_ATIVAS` | `true` (padrão ligado) |
| `AI_CADASTRO_ATIVO` | `false` por padrão; defina `true` para habilitar sugestões de cadastro por imagem |

3. Salve e faça um novo deploy para aplicar as variáveis.

Nunca use prefixo `VITE_` para a chave Gemini. O uso do Gemini para pesquisa textual foi confirmado, limitado aos campos documentados em [docs/almoxarifado.md](docs/almoxarifado.md). A aplicação não envia nomes de mantenedores, matrículas, e-mails, preços, fornecedores, datas de exportação, URLs nem a coluna Foto da planilha. A leitura das fotos do site fica ligada por padrão e pode ser desligada com `AI_FOTOS_ATIVAS=false`.

**O que escolher em `AI_FOTOS_ATIVAS`:**

- `true` (padrão): permite que o servidor leia fotos WebP dos produtos cadastrados no **Site** e as envie ao Gemini quando a resposta depender de uma especificação visível na imagem.
- `false`: a busca com IA continua funcionando com texto, mas nenhuma imagem é baixada ou enviada ao Google.

Essa opção não lê nem envia a coluna `Foto` da aba `Exportacao`. Se você não precisa consultar especificações que aparecem nas fotos, defina `AI_FOTOS_ATIVAS=false`.

O botão **Completar com IA** aparece no formulário de item quando há uma ou mais imagens e `AI_CADASTRO_ATIVO=true`, com `AI_DAILY_LIMIT` positivo. A pessoa escolhe uma imagem; o navegador cria uma cópia WebP reduzida (lado maior de até 1600 px, qualidade inicial 0,8 e tamanho máximo de 800 KiB) para a chamada. Essa cópia não é enviada à galeria nem armazenada. As sugestões só alteram o formulário após **Aplicar selecionados** e só são gravadas quando o item é salvo. Medidas distintas são sugeridas em campos separados; no resultado, o chat permite pedir outra organização dos campos usando a mesma imagem. Cada pedido ao chat é uma nova chamada e conta nos limites da IA. A extração usa o nível mínimo de raciocínio documentado (`thinkingLevel: minimal`) para `gemini-3.5-flash-lite` ([documentação](https://ai.google.dev/gemini-api/docs/thinking)).

## Primeiro acesso administrativo

1. Crie a conta administrativa em **Authentication > Users > Add user**, com e-mail e senha.
2. Copie o **UID** dessa conta.
3. No Firestore, crie `admins/{UID}` (o ID do documento deve ser exatamente o UID) com o campo booleano `active: true`.
4. Entre pela opção **Acesso administrativo**.

As regras não permitem que usuários criem ou alterem documentos `admins` pelo aplicativo. O cadastro inicial é feito uma vez pelo Firebase Console.

## Acesso dos mantenedores

O administrador cadastra cada mantenedor no painel e define uma senha inicial de pelo menos 6 caracteres, além das permissões de entrada e retirada. O mantenedor entra com **matrícula e senha**. Ao editar cadastros antigos sem conta de e-mail/senha do Firebase, o administrador pode provisionar a conta com uma senha inicial.

Uma matrícula sozinha não autentica uma pessoa: ela é um identificador público e qualquer pessoa poderia informar a matrícula de outra, registrar movimentações e falsificar o histórico. Por isso, a matrícula é vinculada a uma conta do Firebase Authentication e exige senha. Não há fluxo de acesso por matrícula sem senha.

Mantenedores podem consultar itens ativos, cadastrar materiais, editar os dados dos itens e excluir peças. Administradores também podem editar e excluir itens. O código de cada novo item é gerado automaticamente em sequência (`ITEM-000001`, `ITEM-000002`...) usando um contador transacional do Firestore; códigos gerados continuam reservados mesmo após excluir o item. A quantidade do estoque continua sendo alterada somente por movimentações, para preservar o histórico; entradas e retiradas de mantenedores respeitam as permissões configuradas pelo administrador. O histórico registra entradas, retiradas, cadastros e exclusões de itens. Excluir um item não apaga seu histórico de movimentações.

### Reverter ações pelo histórico

No painel administrativo, a tela **Movimentações** oferece **Desfazer** para entradas, retiradas, cadastros e exclusões. O sistema mantém o registro original e acrescenta um estorno ao histórico; cada ação só pode ser revertida uma vez. O estorno de uma entrada é bloqueado se deixar o estoque negativo. Um cadastro só pode ser desfeito se o item continuar igual ao original; uma exclusão pode ser desfeita se o código ainda estiver disponível. Itens excluídos após esta atualização mantêm suas imagens no R2 para que possam ser restaurados. Exclusões antigas, sem cópia completa do item no histórico, não podem ser restauradas pelo botão.

## Imagens

Cada item aceita até seis imagens, comprimidas no navegador (até 250 KiB por imagem) e enviadas ao R2 pelas funções de servidor do Vercel. Envios com falha temporária são repetidos com a mesma chave para não criar arquivos duplicados. O Firestore guarda apenas a URL pública e a chave do objeto para possibilitar a remoção quando uma imagem é substituída. As imagens de itens excluídos são preservadas no R2 para permitir a restauração pelo histórico. Imagens antigas em formato base64 são migradas automaticamente para o R2 quando o item é salvo novamente.

## Busca do catálogo

O catálogo mantém um campo `searchText` normalizado, com nome, código, descrição, categoria, unidade, localização e rótulos/valores dos campos personalizados. A busca local exige que todas as palavras estejam presentes, prioriza o código exato e mostra 40 resultados por vez. Os itens ativos são carregados do Firestore em páginas de 300 e mantidos em memória por dois minutos, sem uma leitura a cada tecla. O painel administrativo carrega também os inativos e não fica limitado aos primeiros 300; use **Reindexar busca** para preencher `searchText` em itens antigos.

## Executar

```sh
npm install
npm run dev
```

Scripts disponíveis:

```sh
npm run build   # gera a versão de produção
npm run check   # valida Svelte e TypeScript
npm test        # testes locais da normalização, filtragem e cache da busca
npm run preview # serve localmente o build de produção
```

Para executar os emuladores locais:

```sh
firebase emulators:start --only auth,firestore
```

## Almoxarifado: regras compartilhadas

As regras e os procedimentos do almoxarifado estão em [`docs/almoxarifado.md`](./docs/almoxarifado.md), a única fonte de verdade.
