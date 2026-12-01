import * as React from 'react';
import { ToasterProps } from 'sonner';
export { ToasterProps, toast } from 'sonner';
export { UNDO_TOAST_DURATION, UndoToastOptions, showUndoToast } from './undo-toast.js';

declare const TOAST_DURATION = 5000;
declare function Toaster({ theme, ...props }: ToasterProps): React.JSX.Element;
type ToastType = "success" | "error" | "info" | "warning";
/**
 * Vanhan `showToast(message, type)` -API:n vastine (rascal-pages).
 * Uudessa koodissa kutsu suoraan `toast.success(...)` jne.
 */
declare function showToast(message: string, type?: ToastType): string | number;

export { TOAST_DURATION, type ToastType, Toaster, showToast };
