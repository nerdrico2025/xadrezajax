import { Chess } from "chess.js";
import { describe, expect, it } from "vitest";
import { formatClock } from "@/screens/game/Clock";
import { AI_LEVELS, currentCampaignLevel } from "./aiLevels";
import type { Difficulty } from "./aiLevels";
import { MATE_DIAGRAMS } from "./onboarding";
import { lastSevenDays } from "./week";

const campaign = (dominated: number) =>
  AI_LEVELS.map(({ id }: { id: Difficulty }, i) => ({
    nivel: id,
    desbloqueado: i <= dominated,
    vitorias: i < dominated ? 3 : 0,
    vitorias_para_desbloquear: 3,
    selo_concedido: i < dominated,
  }));

describe("currentCampaignLevel", () => {
  it("é o primeiro nível liberado e ainda sem selo", () => {
    expect(currentCampaignLevel(campaign(0))).toBe("beginner");
    expect(currentCampaignLevel(campaign(2))).toBe("medium");
  });

  it("fica no Mestre com a Campanha concluída", () => {
    expect(currentCampaignLevel(campaign(5))).toBe("master");
  });
});

describe("lastSevenDays", () => {
  it("conta as partidas por dia local e termina hoje", () => {
    const now = new Date(2026, 11, 22, 15);
    const days = lastSevenDays(
      [
        new Date(2026, 11, 22, 0, 5),
        new Date(2026, 11, 22, 14),
        new Date(2026, 11, 16, 23, 50),
        new Date(2026, 11, 15, 23, 50),
      ].map((d) => d.toISOString()),
      now
    );
    expect(days.map((d) => d.games)).toEqual([1, 0, 0, 0, 0, 0, 2]);
    expect(days[6].today).toBe(true);
  });
});

describe("MATE_DIAGRAMS", () => {
  it("só o diagrama marcado tem mate em 1", () => {
    for (const { fen, isMate } of MATE_DIAGRAMS) {
      expect(new Chess(fen).moves().some((san) => san.endsWith("#"))).toBe(isMate);
    }
  });
});

describe("formatClock", () => {
  it("mostra minutos e, no fim, décimos", () => {
    expect(formatClock(600_000)).toBe("10:00");
    expect(formatClock(64_200)).toBe("1:05");
    expect(formatClock(9_340)).toBe("0:09.3");
  });
});
