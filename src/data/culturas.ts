export interface Cultura {
  nome: string;
  tempMin: number;
  tempMax: number;
  imageUrl?: string;
}

export const culturas: Cultura[] = [
  { nome: 'cevada', tempMin: -15, tempMax: 24 },
  { nome: 'trigo de inverno', tempMin: -20, tempMax: 25 },
  { nome: 'couve-de-bruxelas', tempMin: -10, tempMax: 24 },
  { nome: 'repolho', tempMin: -10, tempMax: 24 },
  { nome: 'aveia', tempMin: -8, tempMax: 25 },
  { nome: 'cenoura', tempMin: 7, tempMax: 25 },
  { nome: 'espinafre', tempMin: 7, tempMax: 24 },
  { nome: 'alface', tempMin: 7, tempMax: 24 },
  { nome: 'morango', tempMin: 10, tempMax: 25 },
  { nome: 'batata', tempMin: 10, tempMax: 20 },
  { nome: 'tomate', tempMin: 18, tempMax: 27 },
  { nome: 'pepino', tempMin: 18, tempMax: 30 },
  { nome: 'feijão', tempMin: 15, tempMax: 30 },
  { nome: 'milho', tempMin: 15, tempMax: 32 },
  { nome: 'uvas', tempMin: 15, tempMax: 30 },
  { nome: 'abóbora', tempMin: 18, tempMax: 32 },
  { nome: 'arroz', tempMin: 20, tempMax: 35 },
  { nome: 'melancia', tempMin: 20, tempMax: 35 },
  { nome: 'sorgo', tempMin: 21, tempMax: 38 },
  { nome: 'palmeira de tâmara', tempMin: 20, tempMax: 40 },
];
