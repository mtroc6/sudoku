import type { Poziom } from '../types.ts'

interface GameInfoProps {
  nazwa: string
  poziom: Poziom
  dataRozpoczecia: Date
}

export default function GameInfo({ nazwa, poziom, dataRozpoczecia }: GameInfoProps) {
  return (
    <div>
      <h2>{nazwa}</h2>
      <p>Poziom: {poziom}</p>
      <p>Rozpoczęta: {dataRozpoczecia.toLocaleString('pl-PL')}</p>
    </div>
  )
}
