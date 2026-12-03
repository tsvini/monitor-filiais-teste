// A ordem é a mesma da resposta da Open-Meteo
export const FILIAIS = ['floripa', 'nova-york', 'londres', 'reykjavik', 'dubai', 'cingapura', 'toquio', 'sydney'] as const;
export type FilialId = (typeof FILIAIS)[number];

export const NOMES: Record<FilialId, string> = {
  floripa: 'Florianópolis',
  'nova-york': 'Nova York',
  londres: 'Londres',
  reykjavik: 'Reykjavik',
  dubai: 'Dubai',
  cingapura: 'Cingapura',
  toquio: 'Tóquio',
  sydney: 'Sydney',
};

export const indice = (id: FilialId): number => FILIAIS.indexOf(id);

// Dia gravado (EP18): a Open-Meteo de 27/11
export const HAR_27_11 = 'dados/dia-27-11.har';
