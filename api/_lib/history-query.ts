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

function machineTokens(value: string) {
  return normalize(value).split(/[^a-z0-9]+/).filter(Boolean)
    .map((token) => token.length > 3 && token.endsWith('s') ? token.slice(0, -1) : token);
}

export function maintenanceMachineTerms(query: string, machineNames: string[]) {
  const knownMachineTokens = new Set(machineNames.flatMap(machineTokens));
  const queryTerms = maintenanceSearchTerms(query)
    .map((term) => term.length > 3 && term.endsWith('s') ? term.slice(0, -1) : term)
  const matchedMachineTerms = queryTerms.filter((term) => knownMachineTokens.has(term));
  const numericTerms = queryTerms.filter((term) => /^\d+$/.test(term));
  return [...new Set([
    ...matchedMachineTerms,
    ...(matchedMachineTerms.length && numericTerms.length ? numericTerms : [])
  ])];
}

export function matchesMaintenanceMachineTerms(
  machineNew: string,
  machineOld: string,
  terms: string[]
) {
  const recordMachineTokens = new Set(machineTokens(`${machineNew} ${machineOld}`));
  return terms.every((term) => recordMachineTokens.has(term));
}
