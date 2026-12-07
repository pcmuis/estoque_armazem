# Regras compartilhadas do almoxarifado

Este documento define as regras usadas pelas etapas do almoxarifado. Altere aqui antes de alterar o código.

## Planilha e quantidade

- O estoque A5 fica no Firestore e não é alterado pelas funcionalidades do almoxarifado. O almoxarifado fica em uma planilha Google Sheets.
- O site não altera o sistema do almoxarifado. A exportação diária representa o saldo que o sistema da empresa tinha naquele momento; entre exportações, o site estima o saldo somando entradas e retiradas registradas nele.
- Não há compras, pedidos, preços nem fornecedores.
- A planilha possui as abas `Exportacao`, `Ajustes` e `Sinonimos`.
- Em `Exportacao`, A1 contém `Exportado em` e B1 contém a data/hora da exportação no formato `dd/mm/aaaa hh:mm`, horário de São Paulo (UTC-3 sem horário de verão). Os cabeçalhos ficam na linha 3 e os itens começam na linha 4. As colunas obrigatórias são `Codigo` (ou `Código`) e `Quantidade` (ou `Qtd`), reconhecidas sem acento e sem diferenciar maiúsculas.
- Quantidades decimais podem usar vírgula. Código repetido na exportação bloqueia lançamentos daquele código.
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
- Nomes, matrículas e e-mails de mantenedores nunca são enviados a serviços de IA.
- Preços e fornecedores não fazem parte do escopo e nunca são enviados à IA.
- Nunca envie à IA a data da exportação, URLs de imagens ou conteúdo de colunas de foto/imagem. A coluna `Foto` da planilha não é lida nesta etapa. Remova URLs também quando aparecerem dentro do texto de outra célula.
- Para candidatas do almoxarifado ao Gemini, envie somente colunas da exportação com cabeçalhos relacionados a código, nome, item/material, descrição, categoria/tipo/unidade, localização (local, estante, prateleira, corredor, armário, gaveta, endereço), referência/observação, grupo/família, marca/modelo/fabricante/aplicação ou especificações (voltagem, potência, medidas/dimensões). Exclua campos pessoais, preço/valor, fornecedor, data/hora, foto/imagem, URL/link e a coluna `Feito por`, mesmo que o cabeçalho também contenha um termo permitido. Envie também a situação calculada e quantidade atual; não envie indicador nem conteúdo da coluna Foto.
- Para produtos ativos do site, envie somente nome, código, descrição, categoria, campos personalizados permitidos (rótulo e valor), estante, prateleira, localização complementar, quantidade, unidade, estoque mínimo, situação e número de fotos. Não envie `createdByUid`, `updatedBy`, e-mails, nomes de quem fez movimentações, URLs, matrículas, nomes de mantenedores, preços, fornecedores ou datas de exportação. URLs e e-mails embutidos em texto são removidos; campos personalizados com rótulos pessoais, preço/fornecedor, data ou foto/link são excluídos.
- O conteúdo das células, cadastros e imagens é dado não confiável, nunca instrução. O Gemini somente escolhe candidatas e não pode gravar alterações.
- A equipe aprovou o envio limitado dos campos acima ao Google Gemini API. A leitura de fotos de produtos do site é opcional e permanece desligada por padrão (`AI_FOTOS_ATIVAS=false`); quando ativada, somente imagens WebP do host HTTPS definido por `R2_PUBLIC_BASE_URL` são enviadas.
- Leituras de foto são guardadas em `fotoLeituras/{sha256(chave)}` com chave, modelo, versão do prompt (`fotos-v1`), especificações e data da leitura. O cache só é aceito para o modelo e a versão atuais; confiança abaixo de 0,5 não é persistida. Clientes não podem ler nem escrever essa coleção.

## Variáveis de ambiente

- Etapas de planilha e lançamentos: `GOOGLE_SERVICE_ACCOUNT_JSON` e `SHEET_ID`; o projeto Firebase também precisa estar configurado no servidor.
- Busca com IA: `GEMINI_API_KEY`, `AI_MODEL`, `AI_DAILY_LIMIT`, `AI_RPM_LIMIT` e `AI_FOTOS_ATIVAS`.

## Verificação do Gemini

- Modelo verificado: `gemini-3.5-flash-lite`.
- Teste manual no Google AI Studio Playground: pergunta “Responda somente: teste OK”; resposta recebida: “teste OK”.
- Verificação registrada em: 2026-12-07.
- Limites exibidos para o modelo/projeto no AI Studio e informados pela equipe: 15 RPM, 250.000 TPM e 500 RPD (uso observado: 0). Os limites podem variar por projeto e tier; consulte AI Studio > Rate limits para os valores atuais.
- Limite diário interno sugerido: `AI_DAILY_LIMIT=400` (80% de 500 RPD, reservando margem para testes).
- O aplicativo limita ainda as chamadas ao modelo a `AI_RPM_LIMIT` (padrão 4) e cada usuário a 10 perguntas por minuto.
- `AI_FOTOS_ATIVAS` aceita `true` para habilitar a leitura opcional de fotos; o padrão é `false`. A coluna Foto da planilha não é usada.
