import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// jsdom não toca áudio; sem isto cada lance imprime "Not implemented".
HTMLMediaElement.prototype.play = () => Promise.resolve();

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
