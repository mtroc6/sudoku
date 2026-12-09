import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Uzytkownik } from '../types.ts'
import * as authService from '../services/authService.ts'
import type { AppDispatch } from './store.ts'

interface AuthState {
  uzytkownik: Uzytkownik | null
}

const poczatkowy: AuthState = {
  uzytkownik: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState: poczatkowy,
  reducers: {
    ustawUzytkownika(state, action: PayloadAction<Uzytkownik>) {
      state.uzytkownik = action.payload
    },
    wyloguj(state) {
      state.uzytkownik = null
    },
  },
})

export const { ustawUzytkownika, wyloguj } = authSlice.actions
export default authSlice.reducer

// zwraca true jak sie udalo zalogowac
export function zaloguj(email: string, haslo: string) {
  return async (dispatch: AppDispatch) => {
    const uzytkownik = await authService.zaloguj(email, haslo)
    if (uzytkownik === null) {
      return false
    }
    dispatch(ustawUzytkownika(uzytkownik))
    return true
  }
}
