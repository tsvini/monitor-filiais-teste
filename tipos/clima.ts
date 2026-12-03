export type Clima = 'sol' | 'nublado' | 'chuva' | 'tempestade' | 'neve' | 'neblina';

export const NOME_CLIMA: Record<Clima, string> = {
  sol: 'Céu limpo',
  nublado: 'Nublado',
  chuva: 'Chuva',
  tempestade: 'Tempestade',
  neve: 'Neve',
  neblina: 'Neblina',
};

export interface ClimaAtual {
  current: { temperature_2m: number; weather_code: number };
}

// A resposta chega como unknown: só vira ClimaAtual depois de conferida (EP12)
export function ehClimaAtual(x: unknown): x is ClimaAtual {
  if (typeof x !== 'object' || x === null || !('current' in x)) return false;
  const atual: unknown = x.current;
  if (typeof atual !== 'object' || atual === null) return false;
  return 'temperature_2m' in atual && typeof atual.temperature_2m === 'number' && 'weather_code' in atual && typeof atual.weather_code === 'number';
}

export const temperaturaNaTela = (graus: number): string => `${Math.round(graus)}°`;
