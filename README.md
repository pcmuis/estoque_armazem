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

O `CLOUDFLARE_ACCOUNT_ID` identifica a conta usada no endpoint S3 do R2; `R2_ACCOUNT_ID` também é aceito como alternativa. O bucket R2 precisa estar acessível pelo domínio HTTPS configurado em `R2_PUBLIC_BASE_URL`. Nas funções do Vercel, o projeto Firebase pode ser definido por `VITE_FIREBASE_PROJECT_ID` ou pelo alias `FIREBASE_PROJECT_ID`. As chaves R2 são usadas somente pelas funções `/api/images/*` do Vercel; nunca as inclua no frontend. As funções validam o token Firebase e confirmam que o perfil administrativo ou de funcionário está ativo antes de acessar o bucket.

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

Consulte [as regras compartilhadas](#almoxarifado-regras-compartilhadas) para detalhes sobre datas, quantidades e a atualização diária da exportação.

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

A IA interpreta perguntas sobre o almoxarifado e os produtos ativos do site, mas não grava lançamentos. Retiradas e entradas do almoxarifado continuam exigindo o cartão de confirmação; movimentações de produtos do site usam o fluxo já existente. A busca normal e o estoque A5 continuam disponíveis quando a IA estiver desligada ou indisponível.

### Criar a chave no AI Studio

1. Acesse [Google AI Studio](https://aistudio.google.com/) e entre com a conta Google da equipe.
2. No Playground, escolha ou associe um projeto Google Cloud. Não é necessário criar um app: o Playground serve para testar perguntas; a aplicação chama a Gemini API pelo servidor.
3. Abra **Get API key** e selecione **Create API key**. Escolha o projeto associado ao ambiente do aplicativo.
4. Copie a chave uma única vez e guarde-a como segredo. Não a envie por chat, não a coloque no repositório e não a use em código do navegador.

### Modelo e limites

- Configure `AI_MODEL=gemini-3.5-flash-lite` (Model code exato). Este modelo foi testado no AI Studio Playground em 07/12/2026.
- Na verificação, o AI Studio mostrou 15 RPM, 250.000 TPM e 500 RPD para o projeto. Os limites dependem do projeto/tier e podem mudar; confira **AI Studio > Rate limits** antes de publicar.
- Configure `AI_DAILY_LIMIT=400`, aproximadamente 80% dos 500 RPD verificados, para reservar margem para testes. Esse é o limite interno do aplicativo, não uma cota fornecida pelo Google.
- `AI_RPM_LIMIT=4` limita as chamadas ao modelo por minuto por instância (padrão 4). Cada usuário também é limitado a 10 perguntas por minuto.
- Para desligar a IA sem interromper a busca normal, defina `AI_DAILY_LIMIT=0` no Vercel e faça um novo deploy. A API passa a responder com fallback para busca simples; o A5 e a pesquisa normal continuam funcionando.

### Configurar no Vercel

1. Abra o projeto no Vercel e vá a **Settings > Environment Variables**.
2. Crie as variáveis abaixo nos ambientes desejados:
   - `GEMINI_API_KEY`: chave criada no AI Studio;
   - `AI_MODEL`: `gemini-3.5-flash-lite`;
   - `AI_DAILY_LIMIT`: limite diário inteiro, por exemplo `400`; use `0` para desligar;
   - `AI_RPM_LIMIT`: limite global por minuto, por exemplo `4` (opcional; padrão `4`).
   - `AI_FOTOS_ATIVAS`: escolha `false` ou `true` (digite apenas a palavra, sem aspas).
3. Salve e faça um novo deploy para aplicar as variáveis.

Nunca use prefixo `VITE_` para a chave Gemini. A equipe aprovou o envio limitado dos campos descritos em [docs/almoxarifado.md](./docs/almoxarifado.md) ao Google Gemini API. Nomes de mantenedores, matrículas, e-mails, preços, fornecedores, datas de exportação e URLs não são enviados. Fotos do site só são enviadas com `AI_FOTOS_ATIVAS=true`; a coluna Foto da planilha não é usada.

**O que escolher em `AI_FOTOS_ATIVAS`:**

- `false` (recomendado): a busca com IA continua funcionando com texto, mas nenhuma imagem é baixada ou enviada ao Google.
- `true`: permite que o servidor leia fotos WebP dos produtos cadastrados no **Site** e as envie ao Gemini quando a resposta depender de uma especificação visível na imagem. Isso envia a imagem ao Google; use esta opção somente com a aprovação da equipe e com `R2_PUBLIC_BASE_URL` configurada.

Essa opção não lê nem envia a coluna `Foto` da aba `Exportacao`. Se você não precisa consultar especificações que aparecem nas fotos, mantenha `false`.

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

## Imagens

Cada item aceita até seis imagens, comprimidas no navegador (até 250 KiB por imagem) e enviadas ao R2 pelas funções de servidor do Vercel. Envios com falha temporária são repetidos com a mesma chave para não criar arquivos duplicados. O Firestore guarda apenas a URL pública e a chave do objeto para possibilitar a remoção. Imagens antigas em formato base64 são migradas automaticamente para o R2 quando o item é salvo novamente.

## Executar

```sh
npm install
npm run dev
```

Scripts disponíveis:

```sh
npm run build   # gera a versão de produção
npm run check   # valida Svelte e TypeScript
npm run preview # serve localmente o build de produção
```

Para executar os emuladores locais:

```sh
firebase emulators:start --only auth,firestore
```

## Almoxarifado: regras compartilhadas

[`docs/almoxarifado.md`](./docs/almoxarifado.md) é a fonte de verdade das regras do almoxarifado. O resumo abaixo é mantido para facilitar a consulta; se uma regra mudar, atualize primeiro o documento de regras e depois o código.

### Escopo

- Há dois estoques. O A5 fica no Firestore e não é alterado por esta funcionalidade. O almoxarifado fica numa planilha do Google Sheets.
- O site não altera o sistema do almoxarifado. A exportação diária mostra a quantidade que o sistema da empresa tinha naquele momento. Entre uma exportação e outra, o site mostra uma estimativa, somando as retiradas e entradas lançadas nele.
- Não há compras, pedidos, preços nem fornecedores.

### Planilha (variável `SHEET_ID`)

Três abas, com nomes sem acento.

#### `Exportacao`

- A1: "Exportado em". B1: data e hora em que o sistema da empresa gerou a exportação, no formato dd/mm/aaaa hh:mm, horário de São Paulo (UTC-3, sem horário de verão).
- Cabeçalhos na linha 3. Peças a partir da linha 4.
- Colunas obrigatórias, reconhecidas pelo nome (sem acento e sem diferenciar maiúsculas): Codigo (ou Código) e Quantidade (ou Qtd). As demais colunas são preservadas e mostradas na busca quando existirem.
- Números com vírgula decimal (ex.: 2,5) são lidos como 2.5.
- Cada código é único. Um código repetido bloqueia lançamentos desse código.

#### `Ajustes`

- Cabeçalhos na linha 1. Somente o site escreve, sempre no final da aba. Ninguém edita nem apaga linhas.
- Colunas, nesta ordem: A "Data do fato" (ISO 8601, UTC); B "Registrado em" (ISO 8601, UTC); C "Codigo"; D "Tipo" ("entrada" ou "retirada"); E "Variacao" (positiva para entrada, negativa para retirada); F "Motivo"; G "Feito por"; H "Chave da operacao".

#### `Sinonimos`

- Cabeçalhos na linha 1. Colunas: A "Digitado" e B "Use este termo". Exemplo: "2cv" → "2 CV".

### Quantidade atual

Para cada código:

- Quantidade atual = Quantidade na Exportacao + soma das Variacao das linhas de Ajustes com o mesmo Codigo e Data do fato maior ou igual a B1. Compare ambas em UTC.
- Linhas de Ajustes com Data do fato anterior a B1 continuam no histórico, mas não são somadas, porque a exportação já reflete essas saídas e entradas.
- Arredonde o resultado para 3 casas decimais.

Exemplos:

- Exportação de 10/12 às 08:00 mostra 10. Retirada de 3 com Data do fato 10/12 às 08:30: atual = 7.
- Exportação de 11/12 às 08:00 mostra 7, que já inclui a retirada. A retirada tem Data do fato anterior a B1, então não é descontada de novo: atual = 7.
- Retirada de 1 com Data do fato 11/12 às 10:00: atual = 6.
- Lançamento tardio: a retirada aconteceu às 07:30 e foi lançada no site às 08:20, depois de uma exportação das 08:00 que já a incluía. A Data do fato (07:30) é anterior a B1 (08:00), então não é descontada de novo.

### Data do fato e registro

- Cada lançamento tem a "Data do fato", que é o momento em que a peça saiu ou entrou. Ela vem preenchida com o momento atual e pode ser alterada pelo usuário.
- "Registrado em" é preenchido pelo servidor com o momento da gravação.
- Data do fato no futuro, com mais de 5 minutos de tolerância, é recusada.
- Data do fato com mais de 30 dias exige confirmação extra.
- Data do fato anterior a B1 é aceita, mas o site avisa que ela já está na exportação.

### Lançamentos

- Tipos: retirada e entrada. Correções são feitas com um lançamento de sinal oposto e um motivo. Nenhuma linha é editada ou apagada.
- Permissões: retirada exige canWithdraw; entrada exige canAdd. Administradores podem tudo. Essas permissões vêm do servidor, nunca do cliente.
- "Feito por" recebe o nome do mantenedor, lido no servidor. Para administradores, o valor é "Administrador".
- A quantidade deve ser maior que zero, com até 3 casas decimais. O motivo é opcional, com até 250 caracteres.
- Chave da operação: UUID gerado no cliente quando o cartão de confirmação é aberto. Se a chave já existir na coluna H de Ajustes, nenhuma linha nova é gravada e o servidor devolve o resultado anterior.
- Saldo negativo exige confirmação explícita.
- Bloqueios: B1 vazia ou inválida, código inexistente na Exportacao e código duplicado na Exportacao.
- Avisos que não bloqueiam: exportação com mais de 24 horas.
- Duas requisições simultâneas com a mesma chave podem, raramente, gravar duas linhas. O botão desabilitado durante o envio reduz esse risco.
- Depois de gravar, outras instâncias do servidor podem mostrar o saldo antigo por até 60 segundos, por causa do cache.

### Rotina diária da equipe

1. Gerar a exportação no sistema da empresa.
2. Na aba Exportacao, apagar tudo a partir de A3, sem mexer em A1 e B1.
3. Colar a exportação a partir de A3, com os cabeçalhos.
4. Atualizar B1 com a data e a hora em que a exportação foi gerada.
5. Nunca apagar, editar ou reordenar linhas da aba Ajustes.
6. Preencher a aba Sinonimos quando uma busca não encontrar um item por causa do nome.

### Segurança e privacidade

- A chave da conta de serviço (`GOOGLE_SERVICE_ACCOUNT_JSON`) fica somente no Vercel. Ela dá acesso à planilha e ao Firestore, por isso nunca vai ao frontend nem ao repositório.
- A planilha é compartilhada com o e-mail da conta de serviço como Editor. A aba Ajustes é protegida contra edição manual (Dados > Proteger intervalos).
- Nomes, matrículas e e-mails de mantenedores não são enviados a nenhum serviço de IA.

### Variáveis de ambiente

- Etapas 1 e 2: `GOOGLE_SERVICE_ACCOUNT_JSON` e `SHEET_ID`.
- Etapas 3 e 4: `GEMINI_API_KEY`, `AI_MODEL`, `AI_DAILY_LIMIT`, `AI_RPM_LIMIT` e `AI_FOTOS_ATIVAS` (padrão `false`).
