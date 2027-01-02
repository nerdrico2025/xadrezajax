import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { InputHTMLAttributes } from "react";

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label: string;
  onChange: (value: string) => void;
}

export function Field({ label, onChange, type, ...input }: FieldProps) {
  const [shown, setShown] = useState(false);
  const isPassword = type === "password";
  const field = (
    <input
      required
      {...input}
      type={isPassword && shown ? "text" : type}
      onChange={(e) => onChange(e.target.value)}
    />
  );
  return (
    <label className="field">
      {label}
      {isPassword ? (
        <span className="field-password">
          {field}
          <button
            type="button"
            className="icon-btn"
            aria-label={shown ? "Esconder a senha" : "Mostrar a senha"}
            aria-pressed={shown}
            onClick={() => setShown((v) => !v)}
          >
            {shown ? <EyeSlashIcon size={22} /> : <EyeIcon size={22} />}
          </button>
        </span>
      ) : (
        field
      )}
    </label>
  );
}
