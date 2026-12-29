// Uso: npm run cms:exportar
// Salva o conteúdo do banco local em .cms/exportacao.json. Usuários e chaves não são copiados.
import fs from "node:fs";
import config from "@payload-config";
import { getPayload } from "payload";

const payload = await getPayload({ config });
const tudo = { depth: 0, pagination: false, sort: "id" } as const;

const [categorias, autores, midia, posts, recentes] = await Promise.all([
  payload.find({ collection: "categorias", ...tudo }),
  payload.find({ collection: "autores", ...tudo }),
  payload.find({ collection: "midia", ...tudo }),
  payload.find({ collection: "posts", ...tudo }),
  payload.find({ collection: "posts", draft: true, ...tudo }),
]);

for (const p of posts.docs) {
  if (p._status === "published" && recentes.docs.find((r) => r.id === p.id)?._status === "draft") {
    console.warn(`Atenção: "${p.titulo}" tem alterações não publicadas. Só a versão publicada foi exportada.`);
  }
}

fs.writeFileSync(
  ".cms/exportacao.json",
  JSON.stringify({ categorias: categorias.docs, autores: autores.docs, midia: midia.docs, posts: posts.docs }, null, 2),
);
console.log(
  `Exportados: ${posts.docs.length} posts, ${midia.docs.length} imagens, ${categorias.docs.length} categorias, ${autores.docs.length} autores.`,
);
process.exit(0);
