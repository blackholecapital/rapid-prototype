import type { ChangeEvent } from 'react'

type PageNameFieldProps = {
  value: string
  onChange: (value: string) => void
}

export const PageNameField = ({ value, onChange }: PageNameFieldProps) => (
  <label className="field-group">
    <span>Page Name</span>
    <input
      value={value}
      onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
      placeholder="Name this page"
      maxLength={60}
    />
  </label>
)
