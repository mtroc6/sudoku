interface FormFieldProps {
  label: string
  type: 'text' | 'email' | 'password'
  value: string
  error?: string
  onChange: (wartosc: string) => void
}

export default function FormField({ label, type, value, error, onChange }: FormFieldProps) {
  return (
    <div className="pole">
      <label>
        {label}
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
      {error ? <p className="blad">{error}</p> : null}
    </div>
  )
}
