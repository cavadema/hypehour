import path from "path";
import type { CollectionConfig } from "payload";
import { logado } from "../access";

export const Midia: CollectionConfig = {
  slug: "midia",
  labels: { singular: "Imagem", plural: "Imagens" },
  admin: { group: "Blog" },
  access: { create: logado, read: () => true, update: logado, delete: logado },
  upload: {
    staticDir: path.resolve(process.cwd(), ".cms/midia"),
    mimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif"],
    imageSizes: [
      { name: "card", width: 640, height: 360, position: "centre" },
      { name: "capa", width: 1200, height: 675, position: "centre" },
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
