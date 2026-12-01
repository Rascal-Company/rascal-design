"use client";
"use client";
import {
  UNDO_TOAST_DURATION,
  showUndoToast
} from "./chunk-V7SEJYLF.js";

// src/ui/toaster.tsx
import * as React from "react";
import {
  CircleCheck,
  Info,
  LoaderCircle,
  OctagonX,
  TriangleAlert
} from "lucide-react";
import { Toaster as Sonner, toast } from "sonner";
import { jsx } from "react/jsx-runtime";
function useDocumentTheme() {
  const read = () => typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light";
  const [theme, setTheme] = React.useState(read);
  React.useEffect(() => {
    const el = document.documentElement;
    const obs = new MutationObserver(() => setTheme(read()));
    obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return theme;
}
var TOAST_DURATION = 5e3;
function Toaster({ theme, ...props }) {
  const documentTheme = useDocumentTheme();
  return /* @__PURE__ */ jsx(
    Sonner,
    {
      theme: theme ?? documentTheme,
      position: "top-right",
      closeButton: true,
      duration: TOAST_DURATION,
      className: "toaster group",
      icons: {
        success: /* @__PURE__ */ jsx(CircleCheck, { className: "size-4 text-success-strong" }),
        info: /* @__PURE__ */ jsx(Info, { className: "size-4 text-info-strong" }),
        warning: /* @__PURE__ */ jsx(TriangleAlert, { className: "size-4 text-warning-strong" }),
        error: /* @__PURE__ */ jsx(OctagonX, { className: "size-4 text-destructive-strong" }),
        loading: /* @__PURE__ */ jsx(LoaderCircle, { className: "size-4 animate-spin" })
      },
      style: {
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--popover-foreground)",
        "--normal-border": "var(--border)",
        "--border-radius": "var(--radius-field)"
      },
      toastOptions: {
        classNames: {
          toast: "font-sans shadow-raised",
          description: "text-muted-foreground",
          actionButton: "font-medium"
        }
      },
      ...props
    }
  );
}
function showToast(message, type = "info") {
  return toast[type](message);
}
export {
  TOAST_DURATION,
  Toaster,
  UNDO_TOAST_DURATION,
  showToast,
  showUndoToast,
  toast
};
