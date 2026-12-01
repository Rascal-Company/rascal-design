/**
 * UndoToast (tyylikirjasto, RAS-1623): Rascal muutti jotain, ja muutoksen
 * voi kumota. Ilmoitus kertoo mitä muuttui ja tarjoaa yhden toiminnon,
 * Kumoa. Näkyy pidempään kuin tavallinen ilmoitus, jotta ehtii reagoida.
 *
 * Käyttää sovelluksen olemassa olevaa sonner-Toasteria (ui/sonner.tsx).
 */
interface UndoToastOptions {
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
declare const UNDO_TOAST_DURATION = 8000;
declare function showUndoToast({ message, description, onUndo, undoLabel, duration, id, }: UndoToastOptions): string | number;

export { UNDO_TOAST_DURATION, type UndoToastOptions, showUndoToast };
