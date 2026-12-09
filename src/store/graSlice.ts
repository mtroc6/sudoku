import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Gra, Poziom } from '../types.ts'
import * as gryService from '../services/gryService.ts'
import * as planszeService from '../services/planszeService.ts'
import type { AppDispatch } from './store.ts'

interface GraState {
  aktualna: Gra | null
}

const poczatkowy: GraState = {
  aktualna: null,
}

const graSlice = createSlice({
  name: 'gra',
  initialState: poczatkowy,
  reducers: {
    ustawGre(state, action: PayloadAction<Gra>) {
      state.aktualna = action.payload
    },
  },
})

export const { ustawGre } = graSlice.actions
export default graSlice.reducer

export function wczytajGre(id: number) {
  return async (dispatch: AppDispatch) => {
    const gra = await gryService.pobierzGre(id)
    dispatch(ustawGre(gra))
  }
}

// losuje plansze, zapisuje nowa gre na serwerze i zwraca jej id
export function utworzGre(gracz: string, poziom: Poziom) {
  return async (dispatch: AppDispatch) => {
    const plansza = await planszeService.losujPlansze(poziom)
    const nowa: Gra = {
      id: 0,
      nazwa: 'Gra ' + gracz,
      gracz: gracz,
      poziom: poziom,
      plansza: plansza,
      dataRozpoczecia: new Date(),
      czasGry: 0,
      liczbaPodpowiedzi: 0,
      ukonczona: false,
    }
    const zapisana = await gryService.dodajGre(nowa)
    dispatch(ustawGre(zapisana))
    return zapisana.id
  }
}
