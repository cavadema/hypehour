import type { Access } from "payload";

/** Pessoa com login no painel. A chave MCP do Claude age em nome de quem a criou. */
export const logado: Access = ({ req }) => req.user?.collection === "users";

/**
 * Visitantes só enxergam o que está publicado e cuja data já chegou: um post publicado com data
 * futura fica programado. Quem tem login vê tudo.
 */
export const publicadoOuLogado: Access = ({ req }) =>
  req.user?.collection === "users"
    ? true
    : { _status: { equals: "published" }, publicadoEm: { less_than_equal: new Date().toISOString() } };
