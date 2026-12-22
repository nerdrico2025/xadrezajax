import { useState } from "react";
import { useNavigate } from "react-router";
import { Field } from "@/components/Field";
import { confirmPasswordReset, requestPasswordReset } from "@/services/auth";
import { AuthForm, passwordProblem } from "./AuthForm";

export function RecoverPassword() {
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");

  if (!sent) {
    return (
      <AuthForm
        key="email"
        title="Recuperar senha"
        submitLabel="Enviar código"
        onSubmit={async () => {
          await requestPasswordReset(email.trim());
          setSent(true);
        }}
      >
        <Field label="E-mail" type="email" autoComplete="email" value={email} onChange={setEmail} />
      </AuthForm>
    );
  }

  return (
    <AuthForm
      key="code"
      title="Nova senha"
      submitLabel="Trocar senha"
      notice={`Se houver uma conta com ${email.trim()}, o código de 6 dígitos chega em instantes.`}
      validate={() => passwordProblem(password, confirmation)}
      onSubmit={async () => {
        await confirmPasswordReset(email.trim(), code.trim(), password);
        navigate("/entrar", { state: { notice: "Senha trocada. Entre com a nova senha." } });
      }}
    >
      <Field
        label="Código"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        value={code}
        onChange={setCode}
      />
      <Field
        label="Nova senha"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={setPassword}
      />
      <Field
        label="Repita a nova senha"
        type="password"
        autoComplete="new-password"
        value={confirmation}
        onChange={setConfirmation}
      />
    </AuthForm>
  );
}
