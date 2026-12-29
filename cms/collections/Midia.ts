import path from "path";
import type { CollectionConfig } from "payload";
import { logado } from "../access";

export const Midia: CollectionConfig = {
  slug: "midia",
  labels: { singular: "Imagem", plural: "Imagens" },
  admin: { group: "Blog" },
  access: { create: logado, read: () => true, update: logado, delete: logado },
  upload: {
    // Com o Blob nada é gravado aqui, mas o Payload olha a pasta para não repetir nomes de arquivo.
    staticDir: path.resolve(process.cwd(), process.env.BLOB_READ_WRITE_TOKEN ? ".cms/midia-nuvem" : ".cms/midia"),
    mimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif"],
    imageSizes: [
      { name: "card", width: 640, height: 360, position: "centre" },
      { name: "capa", width: 1200, height: 675, position: "centre" },
      // Compartilhamento em redes sociais.
      { name: "og", width: 1200, height: 630, position: "centre" },
      // Proporções extras que o Google recomenda para artigos.
      { name: "retrato43", width: 1200, height: 900, position: "centre" },
      { name: "quadrada", width: 1200, height: 1200, position: "centre" },
    ],
    adminThumbnail: "card",
  },
  fields: [
    {
      name: "alt",
      label: "Texto alternativo",
      type: "text",
      required: true,
      admin: { description: "Descreva a imagem para quem não consegue vê-la." },
    },
  ],
};
