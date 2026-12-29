# Levar o blog para a produção

Neste computador o CMS usa um arquivo (`.cms/hypehour.db`) e imagens em `.cms/midia`.
Na Vercel usa Postgres e Vercel Blob. A troca é automática, pelas variáveis de ambiente.

## Na Vercel (uma vez)

1. Em **Storage**, criar um Postgres (Neon), de preferência na região `us-east-1`, a mesma das funções do site,
   e um Blob **público**. Conectar os dois ao projeto.
   O Blob precisa da chave fixa `BLOB_READ_WRITE_TOKEN`, que a Vercel não cria mais por padrão:
   `npx vercel storage connect NOME-DO-BLOB --auth token --add-rw-token`.
2. Usar bancos separados para produção e prévia (no Neon, uma branch para cada).
   Todo deploy aplica as migrações no banco que estiver conectado a ele.
3. Em **Settings > Environment Variables**, criar `PAYLOAD_SECRET` com um texto longo e aleatório,
   diferente do local. Ela não pode mudar depois: as chaves MCP dependem dela.

## Neste computador (antes de publicar)

1. Criar `.env.nuvem` com `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `BLOB_READ_WRITE_TOKEN` e `PAYLOAD_SECRET`
   iguais aos da Vercel. O arquivo não vai para o git.
2. `npm run cms:nuvem migrar`: cria as tabelas.
3. `npm run cms:exportar` e `npm run cms:nuvem importar`: copiam posts, categorias, autores e imagens.
4. `npm run cms:nuvem painel` e abrir http://localhost:3100/admin: criar o usuário do painel.
   Pela Vercel isso é bloqueado, para ninguém criar o primeiro usuário antes do dono.

## Publicar

O deploy roda `vercel-build`: aplica migrações pendentes e gera o site. Se o banco falhar, o deploy falha
e a versão anterior continua no ar.

## Mudou algum campo?

`npm run cms:nova-migracao nome-da-mudanca` gera a migração para os dois bancos; `npm run cms:migrar` aplica aqui.
