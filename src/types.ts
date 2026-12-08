export type Poziom = 'latwy' | 'sredni' | 'trudny'

export interface Uzytkownik {
  id: number
  email: string
  haslo: string
  nazwa: string
}

export interface Komorka {
  wiersz: number
  kolumna: number
  wartosc: number | null
  startowa: boolean
}

export interface Plansza {
  komorki: Komorka[][]
  rozwiazanie: number[][]
}

export interface Gra {
  id: number
  nazwa: string
  gracz: string
  poziom: Poziom
  plansza: Plansza
  dataRozpoczecia: Date
  czasGry: number
  liczbaPodpowiedzi: number
  ukonczona: boolean
}
