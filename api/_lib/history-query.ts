function normalize(value: string) {
  return value.trim().toLocaleLowerCase('pt-BR').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ');
}

const stopWords = new Set([
  'a', 'o', 'as', 'os', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na',
  'nos', 'nas', 'e', 'ou', 'qual', 'quais', 'foi', 'ultima', 'ultimo', 'ultimas',
  'ultimos', 'mais', 'recente', 'recentes', 'usada', 'usado', 'utilizada', 'utilizado',
  'maquina', 'maquinas', 'elevador', 'canecas', 'peca', 'pecas', 'historico'
]);

export function maintenanceSearchTerms(query: string) {
  return [...new Set(normalize(query).split(/[^a-z0-9]+/).filter((term) =>
    term.length >= 2 && !stopWords.has(term)
  ))].slice(0, 30);
}
