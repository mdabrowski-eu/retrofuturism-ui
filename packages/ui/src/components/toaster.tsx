import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { NoticeTone } from "../lib/signal-tone";
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "./toast";

const EXIT_ANIMATION_GRACE_PERIOD_MS = 400;

export interface ToastRequest {
  title: ReactNode;
  description?: ReactNode;
  tone?: NoticeTone;
  durationMs?: number;
}

interface QueuedToast extends ToastRequest {
  id: number;
  isOpen: boolean;
}

interface ToasterContextValue {
  showToast: (request: ToastRequest) => void;
}

const ToasterContext = createContext<ToasterContextValue | null>(null);

function useToastQueue() {
  const [queuedToasts, setQueuedToasts] = useState<QueuedToast[]>([]);
  const nextToastIdRef = useRef(0);

  const showToast = useCallback((request: ToastRequest) => {
    const id = nextToastIdRef.current++;
    setQueuedToasts((currentToasts) => [...currentToasts, { ...request, id, isOpen: true }]);
  }, []);

  const dismissToast = useCallback((toastId: number) => {
    setQueuedToasts((currentToasts) =>
      currentToasts.map((toast) => (toast.id === toastId ? { ...toast, isOpen: false } : toast)),
    );
    setTimeout(() => {
      setQueuedToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== toastId));
    }, EXIT_ANIMATION_GRACE_PERIOD_MS);
  }, []);

  return { queuedToasts, showToast, dismissToast };
}

export interface ToasterProviderProps {
  children: ReactNode;
  defaultDurationMs?: number;
}

/** Hosts a toast queue; call `useToast().showToast(...)` from any descendant. */
export function ToasterProvider({ children, defaultDurationMs = 5000 }: ToasterProviderProps) {
  const { queuedToasts, showToast, dismissToast } = useToastQueue();
  const contextValue = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToasterContext.Provider value={contextValue}>
      <ToastProvider duration={defaultDurationMs} swipeDirection="right">
        {children}
        {queuedToasts.map((queuedToast) => (
          <QueuedToastView key={queuedToast.id} toast={queuedToast} onDismiss={dismissToast} />
        ))}
        <ToastViewport />
      </ToastProvider>
    </ToasterContext.Provider>
  );
}

function QueuedToastView({ toast, onDismiss }: { toast: QueuedToast; onDismiss: (toastId: number) => void }) {
  return (
    <Toast
      tone={toast.tone}
      open={toast.isOpen}
      duration={toast.durationMs}
      onOpenChange={(isOpen) => {
        if (!isOpen) onDismiss(toast.id);
      }}
    >
      <ToastTitle>{toast.title}</ToastTitle>
      {toast.description !== undefined && <ToastDescription>{toast.description}</ToastDescription>}
      <ToastClose />
    </Toast>
  );
}

export function useToast(): ToasterContextValue {
  const contextValue = useContext(ToasterContext);
  if (!contextValue) throw new Error("useToast must be used inside <ToasterProvider>.");
  return contextValue;
}
