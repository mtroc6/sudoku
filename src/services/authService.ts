import type { Uzytkownik } from '../types.ts'

const ADRES = 'http://localhost:3001/uzytkownicy'

// szukamy uzytkownika po emailu i sprawdzamy haslo
export async function zaloguj(email: string, haslo: string): Promise<Uzytkownik | null> {
  const odp = await fetch(ADRES + '?email=' + email)
  const lista: Uzytkownik[] = await odp.json()
  if (lista.length === 0 || lista[0].haslo !== haslo) {
    return null
  }
  return lista[0]
}
