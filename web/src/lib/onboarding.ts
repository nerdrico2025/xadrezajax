export type OnboardingExperience = "never" | "casual" | "frequent";

/** O que o servidor recebe para cada resposta. Ele calcula o rating inicial de
 *  três campos; a tela só pergunta a experiência, e os outros dois levam ao
 *  nível correspondente: 800, 1200 e 1600. */
export const STARTING_LEVEL = {
  never: { experience: "never", found_mate: false, frequency: "casual" },
  casual: { experience: "casual", found_mate: false, frequency: "weekly" },
  frequent: { experience: "frequent", found_mate: true, frequency: "weekly" },
} as const satisfies Record<OnboardingExperience, object>;
