import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router'
import type { AppDispatch, RootState } from '../store/store.ts'
import { wczytajGre } from '../store/graSlice.ts'
import GameInfo from '../components/GameInfo.tsx'
import Board from '../components/Board.tsx'

export default function GamePage() {
  const { id } = useParams()
  const gra = useSelector((state: RootState) => state.gra.aktualna)
  const dispatch = useDispatch<AppDispatch>()

  // po wejsciu na strone pobieramy gre o numerze z adresu
  useEffect(() => {
    dispatch(wczytajGre(Number(id)))
  }, [id, dispatch])

  if (gra === null) {
    return <p>Wczytywanie gry...</p>
  }

  return (
    <div>
      <GameInfo nazwa={gra.nazwa} poziom={gra.poziom} dataRozpoczecia={gra.dataRozpoczecia} />
      <Board plansza={gra.plansza} />
    </div>
  )
}
