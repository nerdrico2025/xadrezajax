import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Field } from "@/components/Field";
import { useAuth } from "@/context/AuthContext";
import { login } from "@/services/auth";
import { AuthForm } from "./AuthForm";

export function Login() {
  const { signIn, sessionExpired } = useAuth();
  const { state } = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const notice = sessionExpired
    ? "Sua sessão expirou. Entre novamente."
    : (state as { notice?: string } | null)?.notice;

  return (
    <AuthForm
      title="Entrar"
      submitLabel="Entrar"
      notice={notice}
      // Ao entrar, a rota protegida assume e escolhe o destino.
      onSubmit={async () => signIn(await login(email.trim(), password))}
      footer={
        <>
          <Link to="/recuperar-senha">Esqueci minha senha</Link>
          <p className="muted">
            Ainda não tem conta? <Link to="/cadastro">Criar conta</Link>
          </p>
        </>
      }
    >
      <Field label="E-mail" type="email" autoComplete="email" value={email} onChange={setEmail} />
      <Field
        label="Senha"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={setPassword}
      />
    </AuthForm>
  );
}
