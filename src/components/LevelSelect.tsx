import type { Poziom } from '../types.ts'

interface LevelSelectProps {
  value: Poziom
  onChange: (poziom: Poziom) => void
}

export default function LevelSelect({ value, onChange }: LevelSelectProps) {
  return (
    <div className="pole">
      <label>
        Poziom trudności
        {/* select zawsze daje string, a wartości mogą być tylko z trzech opcji poniżej */}
        <select value={value} onChange={(e) => onChange(e.target.value as Poziom)}>
          <option value="latwy">łatwy</option>
          <option value="sredni">średni</option>
          <option value="trudny">trudny</option>
        </select>
      </label>
    </div>
  )
}
