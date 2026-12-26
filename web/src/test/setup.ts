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

// O jsdom ainda não abre <dialog>.
HTMLDialogElement.prototype.showModal ??= function () {
  this.open = true;
};
HTMLDialogElement.prototype.close ??= function () {
  this.open = false;
};
