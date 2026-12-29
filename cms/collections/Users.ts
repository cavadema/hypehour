import { APIError, type CollectionConfig } from "payload";
import { logado } from "../access";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Usuário", plural: "Usuários" },
  admin: { useAsTitle: "email", group: "Configurações" },
  // Trava o login por 10 minutos depois de 5 senhas erradas.
  auth: { maxLoginAttempts: 5, lockTime: 10 * 60 * 1000 },
  access: { create: logado, read: logado, update: logado, delete: logado },
  hooks: {
    beforeOperation: [
      // Com o banco vazio, o Payload deixa qualquer visitante criar o primeiro usuário.
      // Na Vercel isso fica bloqueado: crie o seu por aqui, com `npm run cms:nuvem painel`.
      ({ args, operation, req }) => {
        if (process.env.VERCEL && operation === "create" && !req.user) {
          throw new APIError("O primeiro usuário só pode ser criado pelo computador do administrador.", 403);
        }
        return args;
      },
    ],
  },
  fields: [{ name: "nome", type: "text" }],
};
