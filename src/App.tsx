import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Route, Routes } from 'react-router'
import type { AppDispatch, RootState } from './store/store.ts'
import { wyloguj } from './store/authSlice.ts'
import Navbar from './components/Navbar.tsx'
import LoginPage from './pages/LoginPage.tsx'
import NewGamePage from './pages/NewGamePage.tsx'
import GamePage from './pages/GamePage.tsx'

export default function App() {
  const uzytkownik = useSelector((state: RootState) => state.auth.uzytkownik)
  const dispatch = useDispatch<AppDispatch>()

  function wylogujSie() {
    dispatch(wyloguj())
  }

  // jak nikt nie jest zalogowany to strony gry przekierowuja na logowanie
  return (
    <div>
      <h1>Sudoku</h1>
      <Navbar uzytkownik={uzytkownik} onWyloguj={wylogujSie} />
      <Routes>
        <Route path="/" element={<Navigate to="/nowa-gra" />} />
        <Route path="/logowanie" element={<LoginPage />} />
        <Route path="/nowa-gra" element={uzytkownik ? <NewGamePage /> : <Navigate to="/logowanie" />} />
        <Route path="/gra/:id" element={uzytkownik ? <GamePage /> : <Navigate to="/logowanie" />} />
        <Route path="*" element={<p>Nie ma takiej strony.</p>} />
      </Routes>
    </div>
  )
}
