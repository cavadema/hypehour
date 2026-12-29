// Uso: npm run cms:nuvem migrar | importar | painel
// Roda o CMS contra o banco e as imagens da nuvem. Na Vercel usa as variáveis do projeto;
// neste computador, as do arquivo .env.nuvem.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { parseEnv } from "node:util";

const comandos = {
  migrar: "npx payload migrate",
  importar: "npx payload run scripts/cms-importar.ts",
  painel: "npx next dev -p 3100",
};
const comando = comandos[process.argv[2]];
const sair = (texto) => {
  console.error(texto);
  process.exit(1);
};
if (!comando) sair(`Use: npm run cms:nuvem ${Object.keys(comandos).join(" | ")}`);

const env = { ...process.env };
if (!process.env.VERCEL) {
  if (!fs.existsSync(".env.nuvem")) sair("Crie o arquivo .env.nuvem (veja .env.example).");
  Object.assign(env, parseEnv(fs.readFileSync(".env.nuvem", "utf8")));
}
// Mudanças de estrutura pedem conexão direta, sem o intermediário (pooler) do Neon.
if (process.argv[2] === "migrar" && env.DATABASE_URL_UNPOOLED) env.DATABASE_URL = env.DATABASE_URL_UNPOOLED;

if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL ?? "")) sair("DATABASE_URL precisa ser o endereço do Postgres.");
if (!env.BLOB_READ_WRITE_TOKEN) sair("Falta BLOB_READ_WRITE_TOKEN.");
if (!env.PAYLOAD_SECRET) sair("Falta PAYLOAD_SECRET.");

process.exit(spawnSync(comando, { shell: true, stdio: "inherit", env }).status ?? 1);
