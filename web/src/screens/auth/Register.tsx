import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Field } from "@/components/Field";
import { useAuth } from "@/context/AuthContext";
import { login, register } from "@/services/auth";
import type { LoginResponse } from "@/services/auth";
import { AuthForm, passwordProblem } from "./AuthForm";

export function Register() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const handleSubmit = async () => {
    await register(name.trim(), email.trim(), password);
    let session: LoginResponse;
    try {
      session = await login(email.trim(), password);
    } catch {
      // A conta já existe: repetir o cadastro daria "e-mail em uso".
      navigate("/entrar", { state: { notice: "Conta criada. Entre para começar." } });
      return;
    }
    signIn(session);
  };

  return (
    <AuthForm
      title="Criar conta"
      submitLabel="Criar conta"
      validate={() => passwordProblem(password, confirmation)}
      onSubmit={handleSubmit}
      footer={
        <p className="muted">
          Já tem conta? <Link to="/entrar">Entrar</Link>
        </p>
      }
    >
      <Field label="Nome" autoComplete="name" value={name} onChange={setName} />
      <Field label="E-mail" type="email" autoComplete="email" value={email} onChange={setEmail} />
      <Field
        label="Senha"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={setPassword}
      />
      <Field
        label="Repita a senha"
        type="password"
        autoComplete="new-password"
        value={confirmation}
        onChange={setConfirmation}
      />
    </AuthForm>
  );
}
