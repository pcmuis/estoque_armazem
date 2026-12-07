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

Configure a planilha do Google Sheets usada pela busca do almoxarifado:

1. Crie uma planilha com as abas `Exportacao`, `Ajustes` (cabeçalhos da linha 1 conforme [as regras compartilhadas](#almoxarifado-regras-compartilhadas)) e `Sinonimos` (cabeçalhos "Digitado" e "Use este termo").
2. No mesmo projeto Firebase, ative a Google Sheets API em **Google Cloud Console > APIs e serviços > Biblioteca**.
3. Gere uma chave da conta de serviço em **Configurações do projeto > Contas de serviço > Gerar nova chave privada**. O e-mail da conta termina em `iam.gserviceaccount.com`.
4. Compartilhe a planilha com esse e-mail como Editor.
5. No Vercel, defina `GOOGLE_SERVICE_ACCOUNT_JSON` (o conteúdo inteiro do arquivo JSON) e `SHEET_ID` (o trecho da URL entre `/d/` e `/edit`).
6. Proteja a aba `Ajustes` em **Dados > Proteger intervalos** para impedir edições manuais.
7. **Aviso:** a chave dá acesso ao Firestore. Não a coloque no repositório nem no `.env` versionado.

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

Este arquivo é a fonte de verdade das regras do almoxarifado. Os prompts das etapas dependem dele. Se uma regra mudar, altere aqui antes de alterar o código.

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
- Etapa 3: `GEMINI_API_KEY`, `AI_MODEL` e `AI_DAILY_LIMIT`.
