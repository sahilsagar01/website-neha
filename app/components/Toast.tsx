"use client";
import { createContext, useContext, useState, useCallback, useEffect } from "react";

type ToastType = "success" | "error" | "info";

type Toast = {
  id: number;
  message: string;
  type: ToastType;
  title?: string;
};

type ToastContextType = {
  showToast: (message: string, type?: ToastType, title?: string) => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

const config: Record<ToastType, { icon: React.ReactNode; bar: string }> = {
  success: {
    bar: "bg-[#0B9E82]",
    icon: (
      <svg className="w-5 h-5 text-[#0B9E82]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
    ),
  },
  error: {
    bar: "bg-red-500",
    icon: (
      <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  info: {
    bar: "bg-blue-500",
    icon: (
      <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
      </svg>
    ),
  },
};

const defaultTitles: Record<ToastType, string> = {
  success: "Success",
  error: "Something went wrong",
  info: "Heads up",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType = "info", title?: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type, title }]);
  }, []);

  function dismiss(id: number) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 w-80 pointer-events-none">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: number) => void }) {
  const [visible, setVisible] = useState(false);

  // mount → visible (triggers CSS transition in)
  useEffect(() => {
    const show = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(show);
  }, []);

  // auto-dismiss after 4s with fade-out
  useEffect(() => {
    const out = setTimeout(() => setVisible(false), 3700);
    const remove = setTimeout(() => onDismiss(toast.id), 4000);
    return () => { clearTimeout(out); clearTimeout(remove); };
  }, [toast.id, onDismiss]);

  function handleDismiss() {
    setVisible(false);
    setTimeout(() => onDismiss(toast.id), 300);
  }

  const { icon, bar } = config[toast.type];
  const title = toast.title ?? defaultTitles[toast.type];

  return (
    <div
      className={`pointer-events-auto relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-all duration-300 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
    >
      {/* top progress bar */}
      <div className={`absolute top-0 left-0 h-0.5 w-full ${bar} origin-left`}
        style={{ animation: visible ? "shrink 4s linear forwards" : "none" }} />

      <div className="flex items-start gap-3 px-4 py-3.5">
        {/* icon */}
        <div className="mt-0.5 flex-shrink-0">{icon}</div>

        {/* text */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900">{title}</p>
          <p className="text-sm text-gray-500 mt-0.5 leading-snug">{toast.message}</p>
        </div>

        {/* close */}
        <button
          onClick={handleDismiss}
          className="flex-shrink-0 mt-0.5 rounded-md p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
