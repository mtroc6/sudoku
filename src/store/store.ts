import { configureStore } from '@reduxjs/toolkit'
import graReducer from './graSlice.ts'
import authReducer from './authSlice.ts'

export const store = configureStore({
  reducer: { gra: graReducer, auth: authReducer },
  // w stanie trzymamy datę (Date), a Redux domyślnie przed tym ostrzega
  middleware: (domyslne) => domyslne({ serializableCheck: false }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
