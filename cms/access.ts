import type { Access } from "payload";

/** Pessoa com login no painel. A chave MCP do Claude age em nome de quem a criou. */
export const logado: Access = ({ req }) => req.user?.collection === "users";

/** Visitantes só enxergam o que está publicado; quem tem login vê também os rascunhos. */
export const publicadoOuLogado: Access = ({ req }) =>
  req.user?.collection === "users" ? true : { _status: { equals: "published" } };
