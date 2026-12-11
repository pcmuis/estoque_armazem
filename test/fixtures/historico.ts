export const historicoHeaders = [
  'Nome da maquina novo',
  'Nome da maquina antigo',
  'Codigo da peça',
  'Nome da peça',
  'Data de utilização',
  'Descrição da O.S.'
];

export const historicoTrecho: string[][] = [
  historicoHeaders,
  ['RESFRIADOR ESTEIRA 01', 'RESFRIADOR ESTEIRA 1', 'ROL-6205', 'ROLAMENTO 6205 ZZ C3 SKF FAG NSK', '19/11/2026', 'Troca preventiva do rolamento'],
  ['RESFRIADOR ESTEIRA 01', 'RESFRIADOR ESTEIRA 1', 'PAR-516', 'PARAF SEXT 5/16', '18/11/2026', 'Substituição de fixadores'],
  ['RESFRIADOR ESTEIRA 01', 'RESFRIADOR ESTEIRA 1', 'PAG-38', 'PARAF SEXT GALV 3/8', '17/11/2026', 'Reparo na proteção'],
  ['RESFRIADOR ESTEIRA 01', 'RESFRIADOR ESTEIRA 1', 'POR-516', 'PORCA SEXT GALV 5/16', '16/11/2026', 'Aperto de fixação'],
  ['RESFRIADOR ESTEIRA 01', 'RESFRIADOR ESTEIRA 1', 'CHV-14', 'CHAVETA 1/4', '15/11/2026', 'Troca da chaveta'],
  ['RESFRIADOR ESTEIRA 01', 'RESFRIADOR ESTEIRA 1', 'ARR-516', 'ARRUELA LISA 5/16', '14/11/2026', 'Revisão de conjunto']
];

export const linhaElevador3 = [
  'ELEVADOR 3', '',
  'ELEV-3', 'CORREIA DO ELEVADOR',
  '13/11/2026', 'Inspeção do elevador'
];

export const historicoCompleto: string[][] = [
  ...historicoTrecho,
  ['RESFRIADOR ESTEIRA 01', 'RESFRIADOR ESTEIRA 1', 'ROL-6306', 'ROLAMENTO 6306 C3', '12/11/2026', 'Troca do rolamento'],
  ['RESFRIADOR ESTEIRA 01', 'RESFRIADOR ESTEIRA 1', 'ROL-22208', 'ROLAMENTO 22208', '11/11/2026', 'Revisão de mancal']
];
