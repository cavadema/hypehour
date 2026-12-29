import type { CollectionConfig } from "payload";
import { logado } from "../access";

export const Categorias: CollectionConfig = {
  slug: "categorias",
  labels: { singular: "Categoria", plural: "Categorias" },
  admin: { useAsTitle: "nome", group: "Blog" },
  access: { create: logado, read: () => true, update: logado, delete: logado },
  fields: [{ name: "nome", type: "text", required: true, unique: true }],
};
