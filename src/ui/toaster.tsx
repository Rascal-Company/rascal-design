"use client";

import * as React from "react";
import {
  CircleCheck,
  Info,
  LoaderCircle,
  OctagonX,
  TriangleAlert,
} from "lucide-react";
import { Toaster as Sonner, toast, type ToasterProps } from "sonner";

/**
 * Toaster ja toast (RAS-1641): yksi ilmoitusten ulkoasu kaikille
 * sovelluksille, sonnerin päällä. Vienti: `@rascal/theme/ui/toast`
 * (vaatii sonnerin sovellukseen).
 *
 *   <Toaster />                      // kerran juuressa
 *   toast.success("Julkaisu ajastettu.")
 *   toast.error("Tallennus epäonnistui.", { description: "Yritä uudelleen." })
 *   toast("Linkki kopioitu.", { action: { label: "Avaa", onClick } })
 *
 * Paikka on oikea yläkulma, kesto 5 s ja sulkemisnappi näkyy, kaikissa
 * sovelluksissa samoin. Teema seuraa <html class="dark">ia.
 */
function useDocumentTheme(): "light" | "dark" {
  const read = () =>
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
  const [theme, setTheme] = React.useState<"light" | "dark">(read);
  React.useEffect(() => {
    const el = document.documentElement;
    const obs = new MutationObserver(() => setTheme(read()));
    obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return theme;
}

export const TOAST_DURATION = 5000;

function Toaster({ theme, ...props }: ToasterProps) {
  const documentTheme = useDocumentTheme();
  return (
    <Sonner
      theme={theme ?? documentTheme}
      position="top-right"
      closeButton
      duration={TOAST_DURATION}
      className="toaster group"
      icons={{
        success: <CircleCheck className="size-4 text-success-strong" />,
        info: <Info className="size-4 text-info-strong" />,
        warning: <TriangleAlert className="size-4 text-warning-strong" />,
        error: <OctagonX className="size-4 text-destructive-strong" />,
        loading: <LoaderCircle className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius-field)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "font-sans shadow-raised",
          description: "text-muted-foreground",
          actionButton: "font-medium",
        },
      }}
      {...props}
    />
  );
}

export type ToastType = "success" | "error" | "info" | "warning";

/**
 * Vanhan `showToast(message, type)` -API:n vastine (rascal-pages).
 * Uudessa koodissa kutsu suoraan `toast.success(...)` jne.
 */
export function showToast(message: string, type: ToastType = "info") {
  return toast[type](message);
}

export { Toaster, toast };
export type { ToasterProps };
export { showUndoToast, UNDO_TOAST_DURATION, type UndoToastOptions } from "./undo-toast";
