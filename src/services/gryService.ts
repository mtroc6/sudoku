import type { Gra } from '../types.ts'

const ADRES = 'http://localhost:3001/gry'

// serwer oddaje datę jako tekst, więc zamieniamy ją z powrotem na Date
function poprawDate(gra: Gra): Gra {
  return { ...gra, dataRozpoczecia: new Date(gra.dataRozpoczecia) }
}

export async function pobierzGre(id: number): Promise<Gra> {
  const odp = await fetch(ADRES + '/' + id)
  return poprawDate(await odp.json())
}

export async function dodajGre(gra: Gra): Promise<Gra> {
  const odp = await fetch(ADRES, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // id nadaje json-server, więc go nie wysyłamy
    body: JSON.stringify({ ...gra, id: undefined }),
  })
  return poprawDate(await odp.json())
}
