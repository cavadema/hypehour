import type { CollectionConfig } from "payload";
import { logado } from "../access";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Usuário", plural: "Usuários" },
  admin: { useAsTitle: "email", group: "Configurações" },
  // Trava o login por 10 minutos depois de 5 senhas erradas.
  auth: { maxLoginAttempts: 5, lockTime: 10 * 60 * 1000 },
  access: { create: logado, read: logado, update: logado, delete: logado },
  fields: [{ name: "nome", type: "text" }],
};
