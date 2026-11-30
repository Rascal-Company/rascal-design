import { toast } from "sonner";

/**
 * UndoToast (tyylikirjasto, RAS-1623): Rascal muutti jotain, ja muutoksen
 * voi kumota. Ilmoitus kertoo mitä muuttui ja tarjoaa yhden toiminnon,
 * Kumoa. Näkyy pidempään kuin tavallinen ilmoitus, jotta ehtii reagoida.
 *
 * Käyttää sovelluksen olemassa olevaa sonner-Toasteria (ui/sonner.tsx).
 */
export interface UndoToastOptions {
  /** Mitä muuttui, esim. "Rascal siirsi julkaisun torstaille." */
  message: string;
  /** Valinnainen lisärivi: miksi. */
  description?: string;
  onUndo: () => void;
  undoLabel?: string;
  /** Millisekunteina; oletus 8 s. */
  duration?: number;
  id?: string | number;
}

export const UNDO_TOAST_DURATION = 8000;

export function showUndoToast({
  message,
  description,
  onUndo,
  undoLabel = "Kumoa",
  duration = UNDO_TOAST_DURATION,
  id,
}: UndoToastOptions): string | number {
  return toast(message, {
    id,
    description,
    duration,
    action: { label: undoLabel, onClick: onUndo },
  });
}
