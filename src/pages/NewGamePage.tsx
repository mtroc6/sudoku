import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import type { Poziom } from '../types.ts'
import type { AppDispatch } from '../store/store.ts'
import { utworzGre } from '../store/graSlice.ts'
import FormField from '../components/FormField.tsx'
import LevelSelect from '../components/LevelSelect.tsx'
import Button from '../components/Button.tsx'

export default function NewGamePage() {
  const [gracz, setGracz] = useState('')
  const [poziom, setPoziom] = useState<Poziom>('latwy')
  const [blad, setBlad] = useState('')
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  async function rozpocznij() {
    const nazwa = gracz.trim()
    if (nazwa.length < 3 || nazwa.length > 20) {
      setBlad('Nazwa gracza musi mieć od 3 do 20 znaków')
      return
    }
    setBlad('')
    // dispatch thunka zwraca to, co zwraca thunk, czyli id nowej gry
    const id = await dispatch(utworzGre(nazwa, poziom))
    navigate('/gra/' + id)
  }

  return (
    <div>
      <h2>Nowa gra</h2>
      <FormField label="Nazwa gracza" type="text" value={gracz} error={blad} onChange={setGracz} />
      <LevelSelect value={poziom} onChange={setPoziom} />
      <Button label="Rozpocznij grę" onClick={rozpocznij} />
    </div>
  )
}
