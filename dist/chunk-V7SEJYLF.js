"use client";

// src/ui/undo-toast.tsx
import { toast } from "sonner";
var UNDO_TOAST_DURATION = 8e3;
function showUndoToast({
  message,
  description,
  onUndo,
  undoLabel = "Kumoa",
  duration = UNDO_TOAST_DURATION,
  id
}) {
  return toast(message, {
    id,
    description,
    duration,
    action: { label: undoLabel, onClick: onUndo }
  });
}

export {
  UNDO_TOAST_DURATION,
  showUndoToast
};
