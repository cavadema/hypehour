// Usado pelo .mcp.json: entrega ao Claude Code a chave MCP do CMS, lida do .env
// (que não vai para o git), para ela não aparecer em nenhum arquivo versionado.
import fs from "node:fs";
import path from "node:path";
import { parseEnv } from "node:util";

const arquivo = path.join(import.meta.dirname, "..", ".env");
const env = fs.existsSync(arquivo) ? parseEnv(fs.readFileSync(arquivo, "utf8")) : {};
const chave = process.env.CMS_MCP_KEY || env.CMS_MCP_KEY;

if (!chave) {
  console.error("Defina CMS_MCP_KEY no arquivo .env com a chave criada em MCP > API Keys.");
  process.exit(1);
}
console.log(JSON.stringify({ Authorization: `Bearer ${chave}` }));
