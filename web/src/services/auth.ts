import type { OnboardingExperience, OnboardingFrequency, OnboardingLevel } from "@/lib/onboarding";
import { postPublic } from "./api";
import { authPost } from "./session";

export interface AuthUser {
  id: number;
  email: string;
  full_name: string;
  username: string | null;
  rating: number;
  onboarding_completed: boolean;
}

export interface LoginResponse {
  access: string;
  refresh: string;
  user: AuthUser;
}

export const login = (email: string, password: string) =>
  postPublic<LoginResponse>("/api/v1/auth/login/", { email, password }, "Falha ao entrar");

export const register = (fullName: string, email: string, password: string) =>
  postPublic(
    "/api/v1/auth/register/",
    { full_name: fullName, email, password, password_confirm: password },
    "Falha ao cadastrar"
  );

export const requestPasswordReset = (email: string) =>
  postPublic("/api/v1/auth/password-reset/", { email }, "Falha ao pedir o código");

export const confirmPasswordReset = (email: string, code: string, password: string) =>
  postPublic(
    "/api/v1/auth/password-reset/confirm/",
    { email, code, new_password: password, password_confirm: password },
    "Falha ao trocar a senha"
  );

export interface OnboardingResult {
  already_completed: boolean;
  /** null quando a conta já tinha passado pelo onboarding. */
  level: OnboardingLevel | null;
  rating: number;
}

export const submitOnboarding = (
  experience: OnboardingExperience,
  foundMate: boolean,
  frequency: OnboardingFrequency
) =>
  authPost<OnboardingResult>(
    "/api/v1/auth/onboarding/",
    { experience, found_mate: foundMate, frequency },
    "Falha ao salvar suas respostas"
  );
