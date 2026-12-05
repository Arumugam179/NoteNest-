import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const isSuccess = toast.tone !== 'info';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 right-4 left-4 sm:left-auto sm:bottom-5 sm:right-5 z-50 animate-toast-in flex justify-end"
    >
      <div className="flex items-center gap-3 rounded-xl border border-[#D8CCF8] bg-[#1E192B] px-4 py-3 text-sm font-medium text-white shadow-lg">
        {isSuccess ? (
          <CheckCircle2 className="h-4 w-4 text-[#C4B5FD] shrink-0" aria-hidden="true" />
        ) : (
          <Info className="h-4 w-4 text-[#C4B5FD] shrink-0" aria-hidden="true" />
        )}
        <span>{toast.text}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="ml-1 flex h-6 w-6 items-center justify-center rounded-md text-[#C4B5FD] hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
