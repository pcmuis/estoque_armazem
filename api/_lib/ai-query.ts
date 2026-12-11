const genericTerms = new Set([
  'almoxarifado', 'busca', 'buscar', 'estoque', 'item', 'itens',
  'material', 'materiais', 'peca', 'pecas', 'produto', 'produtos', 'site'
]);
const lookupStopWords = new Set([
  ...genericTerms,
  'a', 'o', 'as', 'os', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na',
  'nos', 'nas', 'e', 'ou', 'pra', 'para', 'por', 'com', 'sem', 'que', 'qual', 'quais',
  'onde', 'quanto', 'quantos', 'quantas', 'tem', 'tenho', 'temos', 'ha', 'quero', 'preciso',
  'me', 'meu', 'minha', 'esta', 'estao', 'fica', 'ficam'
]);

function normalize(value: string) {
  return value.trim().toLocaleLowerCase('pt-BR').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ');
}

export function shouldReturnAllWarehouseMatches(query: string, intent: string) {
  if (intent !== 'consultar') return false;
  const terms = normalize(query).split(/[^a-z0-9]+/)
    .filter((term) => term.length > 1 && !lookupStopWords.has(term));
  return terms.length > 0 && terms.length <= 2;
}

export function shouldExpandQuery(
  terms: string[],
  candidates: { pontuacao: number }[],
  exactMatch = false
) {
  if (exactMatch) return false;
  const meaningfulTerms = terms.filter((term) => term.length > 1 && term !== 'zerado' && term !== 'negativo');
  if (!meaningfulTerms.length) return false;
  const bestScore = candidates.reduce((score, candidate) => Math.max(score, candidate.pontuacao), 0);
  return bestScore < Math.min(2, meaningfulTerms.length);
}

export function normalizeExpandedTerms(value: unknown, query: string): string[] | null {
  if (!value || typeof value !== 'object' || !('termos' in value) ||
      !Array.isArray((value as { termos?: unknown }).termos)) return null;

  const originalTerms = new Set(normalize(query).split(/[^a-z0-9]+/).filter(Boolean));
  const expandedTerms = new Set<string>();
  for (const rawTerm of (value as { termos: unknown[] }).termos.slice(0, 5)) {
    if (typeof rawTerm !== 'string' || rawTerm.length > 60) continue;
    for (const term of normalize(rawTerm).split(/[^a-z0-9]+/)) {
      if (term.length < 2 || term.length > 30 || originalTerms.has(term) || genericTerms.has(term)) continue;
      expandedTerms.add(term);
      if (expandedTerms.size === 6) return [...expandedTerms];
    }
  }
  return [...expandedTerms];
}
