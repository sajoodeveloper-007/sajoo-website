import data from "./legal.json";

export type LegalSpan = { text: string; bold?: boolean };

export type LegalBlock =
  | { type: "paragraph"; spans: LegalSpan[] }
  | { type: "list"; items: LegalSpan[][] }
  | { type: "spacer" };

export type LegalPage = { title: string; subtitle: string; blocks: LegalBlock[] };

export const legalPages = new Map(Object.entries(data as Record<string, LegalPage>));
