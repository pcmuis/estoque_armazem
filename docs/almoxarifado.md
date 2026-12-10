# Regras compartilhadas do almoxarifado

Este documento define as regras usadas pelas etapas do almoxarifado. Altere aqui antes de alterar o código.

## Planilha e quantidade

- O estoque A5 fica no Firestore e não é alterado pelas funcionalidades do almoxarifado. O almoxarifado fica em uma planilha Google Sheets.
- O site não altera o sistema do almoxarifado. A exportação diária representa o saldo que o sistema da empresa tinha naquele momento; entre exportações, o site estima o saldo somando entradas e retiradas registradas nele.
- Não há compras, pedidos, preços nem fornecedores.
- A planilha possui as abas `Exportacao`, `Ajustes` e `Sinonimos`.
- Em `Exportacao`, A1 contém `Exportado em` e B1 contém a data/hora da exportação no formato `dd/mm/aaaa hh:mm` ou `dd/mm/aaaa hh:mm:ss`, horário de São Paulo (UTC-3 sem horário de verão). Os cabeçalhos ficam na linha 3 e os itens começam na linha 4. As colunas obrigatórias são `Codigo`/`Código`/`Cód.` (também `Codigo do item`) e `Quantidade`/`Qtd`/`Qtde`, reconhecidas sem acento e sem diferenciar maiúsculas.
- Quantidades decimais podem usar vírgula; pontos em grupos de milhar são aceitos (por exemplo, `1.250` = 1250). Um sufixo de unidade separado por espaço também é aceito (por exemplo, `2 un` = 2). Código repetido na exportação bloqueia lançamentos daquele código.
- `Ajustes` é append-only, com cabeçalhos na linha 1 e colunas nesta ordem: `Data do fato`, `Registrado em`, `Codigo`, `Tipo`, `Variacao`, `Motivo`, `Feito por`, `Chave da operacao`. Datas são ISO 8601 UTC. Ninguém edita, apaga ou reordena linhas existentes.
- `Sinonimos` possui os cabeçalhos `Digitado` e `Use este termo`.
- Quantidade atual = quantidade exportada + soma de `Variacao` do mesmo código onde `Data do fato >= B1`, comparadas em UTC. Arredonde para 3 casas decimais. Ajustes anteriores a B1 permanecem no histórico, mas não entram no saldo atual.
- Exemplo: exportação de 10 e retirada de 3 depois de B1 resulta em 7; se uma exportação posterior já mostra 7, a retirada antiga não se desconta novamente.
- Lançamentos anteriores a B1 são aceitos e já estão refletidos na exportação; não alteram a quantidade atual. Exportação inválida bloqueia lançamentos. A exportação com mais de 24 horas gera apenas um aviso.
- Correções são lançamentos novos com sinal oposto e motivo. Nunca edite ou apague lançamentos.

## Datas e lançamentos

- `Data do fato` é o momento em que a peça saiu ou entrou; começa com o horário atual e pode ser alterada pelo usuário. Data futura além de 5 minutos é recusada; data com mais de 30 dias exige confirmação.
- `Registrado em` é o momento de gravação preenchido pelo servidor.
- Retirada exige `canWithdraw`, entrada exige `canAdd`; administradores podem fazer ambas. O servidor lê as permissões e o nome do mantenedor, sem confiar no cliente.
- `Feito por` recebe o nome do mantenedor ou `Administrador`.
- Quantidade deve ser maior que zero, no máximo 1.000.000 e com até 3 casas decimais. Motivo é opcional e limitado a 250 caracteres.
- A chave de operação é UUID gerado ao abrir o cartão. Uma chave já registrada não cria nova linha. Duas requisições simultâneas com a mesma chave ainda podem, raramente, gravar duas linhas.
- Saldo negativo exige confirmação explícita. Código inexistente ou duplicado bloqueia lançamentos.
- Após gravar, outra instância do servidor pode exibir saldo antigo por até 60 segundos devido ao cache.

## Rotina diária

1. Gerar a exportação no sistema da empresa.
2. Na aba `Exportacao`, apagar tudo a partir de A3, sem alterar A1 e B1.
3. Colar a exportação a partir de A3, incluindo os cabeçalhos.
4. Atualizar B1 com a data/hora em que a exportação foi gerada.
5. Nunca editar, apagar ou reordenar linhas da aba `Ajustes`.
6. Preencher `Sinonimos` quando uma busca não encontrar um item por diferença de nome.

## Privacidade e dados enviados à IA

- `GOOGLE_SERVICE_ACCOUNT_JSON` e `GEMINI_API_KEY` ficam somente no servidor/Vercel.
- Nomes, matrículas e e-mails dos cadastros de mantenedores nunca são enviados como dados do sistema. No chat Live, o áudio falado pela pessoa é enviado ao Gemini e pode conter informações que ela própria disser.
- Preços e fornecedores não fazem parte do escopo e nunca são enviados à IA.
- Nunca envie à IA a data da exportação, URLs de imagens ou conteúdo de colunas de foto/imagem. A coluna `Foto` da planilha não é lida nesta etapa. Remova URLs também quando aparecerem dentro do texto de outra célula.
- Para candidatas do almoxarifado ao Gemini, envie somente colunas da exportação com cabeçalhos relacionados a código, nome, item/material, descrição, categoria/tipo/unidade, localização (local, estante, prateleira, corredor, armário, gaveta, endereço), referência/observação, grupo/família, marca/modelo/fabricante/aplicação ou especificações (voltagem, potência, medidas/dimensões). Exclua campos pessoais, preço/valor, fornecedor, data/hora, foto/imagem, URL/link e a coluna `Feito por`, mesmo que o cabeçalho também contenha um termo permitido. Envie também a situação calculada e quantidade atual; não envie indicador nem conteúdo da coluna Foto. A implementação usa os mesmos grupos de cabeçalhos permitidos e excluídos descritos nesta regra.
- Para produtos ativos do site, envie somente nome, código, descrição, categoria, campos personalizados permitidos (rótulo e valor), estante, prateleira, localização complementar, quantidade, unidade, estoque mínimo, situação e número de fotos. Não envie `createdByUid`, `updatedBy`, e-mails, nomes de quem fez movimentações, URLs, matrículas, nomes de mantenedores, preços, fornecedores ou datas de exportação. URLs e e-mails embutidos em texto são removidos; campos personalizados com rótulos pessoais, preço/fornecedor, data ou foto/link são excluídos.
- O conteúdo das células, cadastros, imagens e áudio é dado não confiável, nunca instrução. Na busca textual, o Gemini pode expandir termos quando não há candidatos ou a correspondência é fraca; o servidor busca novamente nos estoques e o modelo só pode selecionar candidatas reais recebidas. No Live, a ferramenta retorna candidatas e o modelo conversa sobre elas. Nenhum dos modelos pode gravar alterações.
- O uso do Gemini para pesquisa textual foi confirmado, limitado aos campos listados acima. `AI_DAILY_LIMIT` é configurado no Vercel; valor zero desliga a IA e ativa a busca normal como fallback. Em falhas do provedor (429, 5xx, timeout ou modelo indisponível), a pesquisa tenta `gemini-3.1-flash-lite`; o Live tenta `gemini-3.8-live` se `gemini-4-live` falhar ao emitir o token ou completar a conexão inicial. O limite diário é agregado no app, não é uma leitura das cotas por modelo no AI Studio; cada tentativa de fallback, expansão de consulta e leitura de foto necessária também consome o limite. Não há troca preventiva aos 90%. A leitura de fotos de produtos do site fica ligada por padrão (`AI_FOTOS_ATIVAS=true`); use `AI_FOTOS_ATIVAS=false` para desligar. Somente imagens WebP do host HTTPS definido por `R2_PUBLIC_BASE_URL` são enviadas.
- O botão de voz usa `gemini-4-live` diretamente, sem chamar o modelo de pesquisa textual. O áudio da conversa é enviado pelo navegador ao Gemini; para buscar peças, uma ferramenta de leitura retorna somente candidatas dos dois estoques e campos permitidos acima. A ferramenta não pode gravar movimentações nem acessar outros serviços. O servidor emite um token Live de uso único e curta duração; a chave `GEMINI_API_KEY` nunca vai ao navegador. A interface encerra cada sessão após cinco minutos. A instrução restringe o assunto, mas a proteção de dados e operações também depende da ferramenta limitada no servidor, não só do prompt.
- O cadastro assistido por imagem fica desligado por padrão. Para habilitar, defina `AI_CADASTRO_ATIVO=true` e um `AI_DAILY_LIMIT` positivo. O formulário envia somente uma cópia temporária da imagem escolhida, reduzida no navegador para WebP de até 800 KiB; ela não é gravada no Firestore, no R2 ou no cache. O Gemini recebe a imagem, nome e categoria atuais, e devolve sugestões que precisam ser conferidas e aplicadas manualmente antes de salvar o item. Medidas distintas são sugeridas em campos separados; no resultado, é possível usar o chat para pedir outra organização dos campos, reutilizando a mesma imagem. Cada refinamento é uma nova chamada e conta nos limites da IA. A instrução ignora preços, fornecedores e dados pessoais; textos da imagem são tratados como dados, nunca como instruções.
- As chamadas de pergunta e leitura de foto têm timeout de 20 segundos; o download de cada foto continua limitado a 5 segundos. HTTP 503 e timeout permitem uma nova tentativa após 2 segundos. Cada tentativa consome cota diária e limite por minuto. As chamadas registram somente operação, duração e resultado, nunca pergunta, imagem ou token.
- O catálogo do site possui `searchText`, normalizado sem acentos e com espaços colapsados, montado a partir dos campos do item e das informações adicionais. A busca carrega itens ativos em páginas de 300 e mantém o resultado em memória por dois minutos. Administradores podem usar `Reindexar busca` para preencher documentos antigos sem esse campo.
- Leituras de foto são guardadas em `fotoLeituras/{sha256(chave)}` com chave, modelo, versão do prompt (`fotos-v1`), especificações e data da leitura. O cache só é aceito para o modelo e a versão atuais; confiança abaixo de 0,5 não é persistida. Clientes não podem ler nem escrever essa coleção.

## Variáveis de ambiente

- No Vercel, configure `GOOGLE_SERVICE_ACCOUNT_JSON`, `SHEET_ID`, `VITE_FIREBASE_PROJECT_ID` (ou `FIREBASE_PROJECT_ID`), `R2_PUBLIC_BASE_URL`, `GEMINI_API_KEY`, `AI_MODEL=gemini-3.5-flash-lite`, `AI_DAILY_LIMIT` conforme o limite aprovado, `AI_RPM_LIMIT=7`, `AI_FOTOS_ATIVAS=true` e `AI_CADASTRO_ATIVO=false` até que o recurso seja aprovado.
- `AI_DAILY_LIMIT=0` desliga a IA, inclusive o chat por voz; valores positivos habilitam a busca dentro do limite configurado. A emissão de token Live e cada consulta de peças pela conversa contam nesse limite. O limite contabiliza chamadas, não minutos de áudio; o uso também está sujeito à cota e cobrança definidas no Google AI Studio. A leitura de fotos fica ligada por padrão e pode ser desligada explicitamente.
- `AI_CADASTRO_ATIVO=true` habilita a extração de campos de imagem no cadastro, desde que `AI_DAILY_LIMIT` seja maior que zero. O endpoint `GET /api/ai/cadastro/status` informa a disponibilidade sem chamar o Gemini.

## Verificação do Gemini

- Modelo: a preencher.
- Data da verificação: a preencher.
- Limites lidos em AI Studio > Rate limits: a preencher.
- Responsável pela verificação: a preencher.
- O aplicativo limita as chamadas ao modelo por `AI_RPM_LIMIT` (padrão 7) e cada usuário a 10 perguntas por minuto.
- `AI_FOTOS_ATIVAS` aceita `true` para ligar ou `false` para desligar a leitura de fotos; o padrão é `true`. A coluna Foto da planilha não é usada.

## Indicador de status do Gemini

- Verde (`ativo`): chave e modelo responderam ao endpoint de metadados, a conta de serviço conseguiu consultar o Firestore e a cota diária não chegou a 80%.
- Amarelo (`atencao`): o uso diário chegou a 80% do limite configurado, mas ainda está abaixo do limite.
- Vermelho (`erro`): configuração incompleta, problema de acesso ao modelo ou Firestore, falha na última chamada real ou cota diária esgotada.
- Cinza (`desligado` ou indisponível): `AI_DAILY_LIMIT` está ausente/zerado, ou o endpoint de status não respondeu. Com limite zero, não é feita chamada de status ao Gemini nem ao Firestore pela conta de serviço.
- A verificação GET de metadados do modelo usa `GET /v1beta/models/{model}` e só lê informações do modelo; não chama `generateContent` nem consome cota de geração. Referência: [Gemini API Models](https://ai.google.dev/api/models) e [Rate limits](https://ai.google.dev/gemini-api/docs/rate-limits).
- A extração usa `thinkingConfig.thinkingLevel: minimal`: a documentação de [Gemini thinking](https://ai.google.dev/gemini-api/docs/thinking) lista `minimal` entre os níveis aceitos pelo `gemini-3.5-flash-lite`, inclusive como nível padrão do modelo.
- O resultado dessa leitura de metadados fica em cache por 10 minutos; o status geral por 60 segundos. O botão administrativo `Testar agora` faz uma geração real curta, consome a cota e permite no máximo um teste por minuto por administrador, com intervalo registrado no Firestore.
