import { Navigate, Route, Routes } from 'react-router'
import Navbar from './components/Navbar.tsx'
import LoginPage from './pages/LoginPage.tsx'
import NewGamePage from './pages/NewGamePage.tsx'
import GamePage from './pages/GamePage.tsx'

export default function App() {
  return (
    <div>
      <h1>Sudoku</h1>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/nowa-gra" />} />
        <Route path="/logowanie" element={<LoginPage />} />
        <Route path="/nowa-gra" element={<NewGamePage />} />
        <Route path="/gra/:id" element={<GamePage />} />
        <Route path="*" element={<p>Nie ma takiej strony.</p>} />
      </Routes>
    </div>
  )
}
