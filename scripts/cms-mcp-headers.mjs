// Usado pelo .mcp.json: entrega ao Claude Code a chave MCP do CMS, lida do .env
// (que não vai para o git), para ela não aparecer em nenhum arquivo versionado.
// Sem argumento usa a chave do painel local; com "site", a do painel em produção.
import fs from "node:fs";
import path from "node:path";
import { parseEnv } from "node:util";

const arquivo = path.join(import.meta.dirname, "..", ".env");
const env = fs.existsSync(arquivo) ? parseEnv(fs.readFileSync(arquivo, "utf8")) : {};
const nome = process.argv[2] === "site" ? "CMS_MCP_KEY_SITE" : "CMS_MCP_KEY";
const chave = process.env[nome] || env[nome];

if (!chave) {
  console.error(`Defina ${nome} no arquivo .env com a chave criada em MCP > API Keys.`);
  process.exit(1);
}
console.log(JSON.stringify({ Authorization: `Bearer ${chave}` }));
