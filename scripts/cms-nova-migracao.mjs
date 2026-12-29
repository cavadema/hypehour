// Uso: npm run cms:nova-migracao nome-da-mudanca
// Gera a mudança para os dois bancos: o arquivo local (SQLite) e o da nuvem (Postgres).
import { spawnSync } from "node:child_process";

const nome = process.argv[2];
if (!/^[a-z0-9-]+$/.test(nome ?? "")) {
  console.error("Diga o nome da mudança, só com letras minúsculas, números e hífen: npm run cms:nova-migracao novo-campo");
  process.exit(1);
}

// Gerar a migração só compara os campos; não se conecta a nenhum banco.
const bancos = {
  SQLite: { DATABASE_URL: "file:./.cms/hypehour.db" },
  // Endereço e token de mentira, só para o Payload montar as tabelas como na nuvem.
  Postgres: { DATABASE_URL: "postgres://sem-conexao@localhost:1/x", BLOB_READ_WRITE_TOKEN: "vercel_blob_rw_exemplo_exemplo" },
};
for (const [banco, env] of Object.entries(bancos)) {
  console.log(`\n${banco}:`);
  const { status } = spawnSync(`npx payload migrate:create ${nome} --skip-empty`, {
    shell: true,
    stdio: "inherit",
    env: { ...process.env, ...env },
  });
  if (status) process.exit(status);
}
