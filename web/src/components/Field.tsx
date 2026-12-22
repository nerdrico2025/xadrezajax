import type { InputHTMLAttributes } from "react";

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label: string;
  onChange: (value: string) => void;
}

export function Field({ label, onChange, ...input }: FieldProps) {
  return (
    <label className="field">
      {label}
      <input required {...input} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
