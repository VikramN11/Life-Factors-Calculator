export const LIFE_FACTORS = [
  { id: 'genetic', name: 'Genetic Inheritance', min: 9.333, max: 10.777 },
  { id: 'constitutional', name: 'Constitutional Vitality', min: 8.111, max: 9.111 },
  { id: 'mental', name: 'Mental Patterns', min: 6.111, max: 7.111 },
  { id: 'intellectual', name: 'Intellectual Capacity', min: 6.333, max: 6.999 },
  { id: 'emotional', name: 'Emotional Foundation', min: 7.111, max: 7.999 },
  { id: 'spiritual', name: 'Spiritual Lineage', min: 5.011, max: 6.011 },
  { id: 'soul', name: 'Soul Connections', min: 5.111, max: 6.222 },
] as const

export type FactorId = (typeof LIFE_FACTORS)[number]['id']
