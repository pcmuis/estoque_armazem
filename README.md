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
```

No Vercel, configure também estas variáveis de ambiente para as funções de servidor (não use o prefixo `VITE_`):

```env
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
CLOUDFLARE_ACCOUNT_ID=...
R2_BUCKET=...
R2_PUBLIC_BASE_URL=https://...
```

O `CLOUDFLARE_ACCOUNT_ID` identifica a conta usada no endpoint S3 do R2; `R2_ACCOUNT_ID` também é aceito como alternativa. O bucket R2 precisa estar acessível pelo domínio HTTPS configurado em `R2_PUBLIC_BASE_URL`. As chaves R2 são usadas somente pelas funções `/api/images/*` do Vercel; nunca as inclua no frontend. As funções validam o token Firebase e confirmam que o perfil administrativo ou de funcionário está ativo antes de acessar o bucket.

No Firebase Console, habilite **Authentication > Sign-in method > E-mail/senha** e crie o banco em **Firestore Database**. Depois, na raiz deste repositório, publique as regras e índices:

```sh
npx firebase-tools login
npx firebase-tools deploy --only firestore:rules,firestore:indexes --project estoque-armazem
```

O comando publica somente as regras e índices do Firestore; não publica nem executa Cloud Functions. Os índices compostos usados pelas consultas estão em `firestore.indexes.json`.

O frontend e o arquivo `vercel.json` também precisam ser publicados no Vercel (por exemplo, enviando as alterações para a branch conectada ao projeto). O PWA atualizará as abas abertas ao detectar a nova versão; se uma aba ainda mostrar o painel antigo após a publicação, feche e reabra o site ou faça uma atualização forçada do navegador.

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

Para executar os emuladores locais:

```sh
firebase emulators:start --only auth,firestore
```
