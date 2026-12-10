import type { Plansza } from '../types.ts'

interface BoardProps {
  plansza: Plansza
}

export default function Board({ plansza }: BoardProps) {
  return (
    <table className="plansza">
      <tbody>
        {plansza.komorki.map((wiersz, w) => (
          <tr key={w}>
            {wiersz.map((komorka, k) => (
              <td key={k} className={komorka.startowa ? 'startowa' : ''}>
                {komorka.wartosc}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
