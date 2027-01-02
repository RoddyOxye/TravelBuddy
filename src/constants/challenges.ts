import type { Challenge } from '../types/challenge';

// Distância máxima ao local para o check-in contar (em km: 0.2 = 200 metros)
export const CHECK_IN_RADIUS_KM = 0.2;

// Os desafios da app e os locais de cada um
export const CHALLENGES: Challenge[] = [
  {
    id: 'lisbon',
    icon: 'trophy-outline',
    places: [
      { id: 'torre-belem', name: 'Torre de Belém', area: 'Belém', latitude: 38.6916, longitude: -9.216 },
      { id: 'jeronimos', name: 'Mosteiro dos Jerónimos', area: 'Belém', latitude: 38.6979, longitude: -9.2068 },
      { id: 'castelo', name: 'Castelo de São Jorge', area: 'Alfama', latitude: 38.7139, longitude: -9.1335 },
      { id: 'comercio', name: 'Praça do Comércio', area: 'Baixa', latitude: 38.7075, longitude: -9.1364 },
      { id: 'santa-justa', name: 'Elevador de Santa Justa', area: 'Baixa', latitude: 38.7121, longitude: -9.1394 },
    ],
  },
  {
    id: 'viewpoints',
    icon: 'eye-outline',
    places: [
      { id: 'sao-pedro', name: 'São Pedro de Alcântara', area: 'Bairro Alto', latitude: 38.7155, longitude: -9.1445 },
      { id: 'portas-sol', name: 'Portas do Sol', area: 'Alfama', latitude: 38.7124, longitude: -9.1302 },
      { id: 'santa-luzia', name: 'Santa Luzia', area: 'Alfama', latitude: 38.7118, longitude: -9.1303 },
    ],
  },
  {
    id: 'flavours',
    icon: 'cafe-outline',
    places: [
      { id: 'pasteis-belem', name: 'Pastéis de Belém', area: 'Belém', latitude: 38.6975, longitude: -9.2032 },
      { id: 'time-out', name: 'Time Out Market', area: 'Cais do Sodré', latitude: 38.7069, longitude: -9.1459 },
      { id: 'ginjinha', name: 'A Ginjinha', area: 'Rossio', latitude: 38.7145, longitude: -9.1387 },
    ],
  },
];