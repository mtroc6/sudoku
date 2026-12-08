import type { Plansza, Poziom } from '../types.ts'

const ADRES = 'http://localhost:3001/plansze'

export async function losujPlansze(poziom: Poziom): Promise<Plansza> {
  const odp = await fetch(ADRES + '?poziom=' + poziom)
  const plansze = await odp.json()
  const wylosowana = plansze[Math.floor(Math.random() * plansze.length)]
  return { komorki: wylosowana.komorki, rozwiazanie: wylosowana.rozwiazanie }
}
