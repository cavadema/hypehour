import type { CollectionConfig } from "payload";
import { logado } from "../access";

export const Autores: CollectionConfig = {
  slug: "autores",
  labels: { singular: "Autor", plural: "Autores" },
  admin: { useAsTitle: "nome", group: "Blog", description: "Quem assina os posts. Use pessoas reais." },
  access: { create: logado, read: () => true, update: logado, delete: logado },
  fields: [
    { name: "nome", type: "text", required: true },
    { name: "cargo", type: "text", admin: { description: "Ex.: Fundador do Hypehour" } },
    { name: "bio", type: "textarea", maxLength: 300, admin: { description: "Experiência com o assunto, em uma ou duas frases." } },
    { name: "foto", type: "upload", relationTo: "midia" },
    { name: "perfil", label: "Link do perfil", type: "text", admin: { description: "Ex.: LinkedIn. Começa com https://" }, validate: (v: unknown) => !v || /^https:\/\/\S+$/.test(String(v)) || "Use um endereço que comece com https://" },
  ],
};
