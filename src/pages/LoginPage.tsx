import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import type { AppDispatch } from '../store/store.ts'
import { zaloguj } from '../store/authSlice.ts'
import FormField from '../components/FormField.tsx'
import Button from '../components/Button.tsx'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [haslo, setHaslo] = useState('')
  const [blad, setBlad] = useState('')
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  async function zalogujSie() {
    if (!email.includes('@')) {
      setBlad('Nieprawidłowy e-mail')
      return
    }
    if (haslo.length < 6) {
      setBlad('Hasło musi mieć co najmniej 6 znaków')
      return
    }
    // thunk zwraca true jak konto istnieje i haslo pasuje
    const udalo = await dispatch(zaloguj(email, haslo))
    if (udalo) {
      navigate('/nowa-gra')
    } else {
      setBlad('Nieprawidłowy e-mail lub hasło')
    }
  }

  return (
    <div>
      <h2>Logowanie</h2>
      <FormField label="E-mail" type="email" value={email} onChange={setEmail} />
      <FormField label="Hasło" type="password" value={haslo} onChange={setHaslo} />
      <Button label="Zaloguj" onClick={zalogujSie} />
      {blad ? <p className="blad">{blad}</p> : null}
    </div>
  )
}
