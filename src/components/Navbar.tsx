import { Link } from 'react-router'
import type { Uzytkownik } from '../types.ts'
import Button from './Button.tsx'

interface NavbarProps {
  uzytkownik: Uzytkownik | null
  onWyloguj: () => void
}

export default function Navbar({ uzytkownik, onWyloguj }: NavbarProps) {
  // niezalogowany widzi tylko logowanie
  if (uzytkownik === null) {
    return (
      <nav className="menu">
        <Link to="/logowanie">Logowanie</Link>
      </nav>
    )
  }

  return (
    <nav className="menu">
      <Link to="/nowa-gra">Nowa gra</Link>
      <span>Zalogowany: {uzytkownik.nazwa} </span>
      <Button label="Wyloguj" onClick={onWyloguj} />
    </nav>
  )
}
